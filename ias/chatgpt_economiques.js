"use strict";

/**
 * IA orientée économie.
 *
 * Principes :
 * - développer rapidement une masse de récolteurs ;
 * - privilégier le harvester (4 actions) au druide (2 actions),
 *   tout en acceptant le druide comme solution de remplacement ;
 * - répartir les récolteurs sur les gisements au lieu de les regrouper ;
 * - récolter avant de chercher le combat, sauf danger immédiat ;
 * - ne produire des combattants que lorsque la pression ennemie le justifie ;
 * - étendre le nombre de campfires progressivement.
 *
 * Les interfaces ECS / world / actions utilisées sont celles de l'IA originale.
 */
class IA {
    constructor(ECS, world, actions) {
        this.ECS = ECS;
        this.world = world;
        this.actions = actions;
        this.owner = undefined;

        this.maxActionPasses = 12;

        // Paramètres stratégiques modifiables selon l'équilibrage du jeu.
        this.strategy = {
            minHarvesters: 3,
            maxHarvesters: 8,
            harvestersPerResourceHex: 0.40,
            extraHarvesterLimit: 1,
            foodReserve: 8,
            toolReserve: 4,
            harvestMoveWeight: 3.0,
            crowdingPenalty: 7,
            dangerRadius: 2,
            emergencyRadius: 1,
            campfirePerHarvesters: 4,
            maxCampfires: 3
        };
    }

    setOwner(owner) {
        this.owner = owner;
    }

    // ==================================================
    // OUTILS GÉNÉRAUX
    // ==================================================

    getUnitData(entity) {
        const name = this.ECS.Name?.get(entity);
        return name ? Data.units?.[name] : undefined;
    }

    getUnitName(entity) {
        return this.ECS.Name?.get(entity);
    }

    isEnemy(entity) {
        const entityOwner = this.ECS.Owner?.get(entity);
        return entityOwner !== undefined && entityOwner !== this.owner;
    }

    isFriendly(entity) {
        return this.ECS.Owner?.get(entity) === this.owner;
    }

    getActualHP(entity) {
        const stats = this.ECS.CombatStats?.get(entity);
        if (!stats) return 0;
        return stats.actualHP ?? stats.hp ?? 0;
    }

    getHexKey(position) {
        return `${position.q},${position.r}`;
    }

    isHexPositionOccupied(hexPosition, ignoredEntity = undefined) {
        if (!hexPosition) return true;

        let occupied = false;

        this.ECS.Position?.forEach((position, entity) => {
            if (
                entity !== ignoredEntity &&
                position.q === hexPosition.q &&
                position.r === hexPosition.r &&
                this.ECS.Passable?.get(entity) !== true
            ) {
                occupied = true;
            }
        });

        return occupied;
    }

    getUnitsInHexes(hexes) {
        const keys = new Set((hexes ?? []).map(hex => this.getHexKey(hex)));
        const result = [];

        this.ECS.Position?.forEach((position, entity) => {
            if (!keys.has(this.getHexKey(position))) return;

            const stats = this.ECS.CombatStats?.get(entity);
            const owner = this.ECS.Owner?.get(entity);
            if (!stats || owner === undefined || this.getActualHP(entity) <= 0) return;

            result.push({ entity, position, stats, owner });
        });

        return result;
    }

    getNearestEnemyDistance(position, ignoredEntity = undefined) {
        if (!position) return Infinity;

        let nearestDistance = Infinity;

        this.ECS.Position?.forEach((enemyPosition, entity) => {
            if (entity === ignoredEntity || !this.isEnemy(entity)) return;
            if (!this.ECS.CombatStats?.get(entity)) return;
            if (this.getActualHP(entity) <= 0) return;

            nearestDistance = Math.min(
                nearestDistance,
                World.getDistance(position, enemyPosition)
            );
        });

        return nearestDistance;
    }

    getOwnedUnitCounts() {
        const counts = {
            total: 0,
            harvesters: 0,
            defenders: 0,
            byName: Object.create(null)
        };

        this.ECS.Name?.forEach((name, entity) => {
            if (!this.isFriendly(entity)) return;

            const data = Data.units?.[name];
            if (!data) return;

            counts.total++;
            counts.byName[name] = (counts.byName[name] ?? 0) + 1;

            if (data.isHarvester === true) {
                counts.harvesters++;
            } else if (name !== "campfire") {
                counts.defenders++;
            }
        });

        return counts;
    }

    getCampfireCount() {
        let count = 0;

        this.ECS.UnitsCreated?.forEach((unitsCreated, campfire) => {
            if (this.isFriendly(campfire)) count++;
        });

        return count;
    }

    getOwnedHarvesterPositions(ignoredEntity = undefined) {
        const result = [];

        this.ECS.Position?.forEach((position, entity) => {
            if (entity === ignoredEntity || !this.isFriendly(entity)) return;
            if (this.getUnitData(entity)?.isHarvester !== true) return;
            if (this.getActualHP(entity) <= 0) return;

            result.push({ entity, position });
        });

        return result;
    }

    // ==================================================
    // LECTURE PRUDENTE DE L'INVENTAIRE
    // ==================================================
    // La seule méthode d'inventaire explicitement utilisée par le code
    // d'origine est inventory.has(prix). On tente donc plusieurs formes
    // courantes de lecture, sans supposer qu'elles existent.

    readAmountValue(value) {
        if (typeof value === "number" && Number.isFinite(value)) return value;
        if (typeof value === "string" && value.trim() !== "") {
            const parsed = Number(value);
            if (Number.isFinite(parsed)) return parsed;
        }

        if (value && typeof value === "object") {
            for (const key of ["amount", "quantity", "value", "count", "current"]) {
                const candidate = value[key];
                if (typeof candidate === "number" && Number.isFinite(candidate)) {
                    return candidate;
                }
            }
        }

        return undefined;
    }

    getResourceAmount(resourceName) {
        const inventory = this.owner?.inventory;
        if (!inventory || !resourceName) return undefined;

        const methodNames = ["getAmount", "amountOf", "quantityOf", "get"];

        for (const methodName of methodNames) {
            if (typeof inventory[methodName] !== "function") continue;

            try {
                const amount = this.readAmountValue(inventory[methodName](resourceName));
                if (amount !== undefined) return amount;
            } catch (_) {
                // Certaines implémentations peuvent attendre un autre type d'argument.
            }
        }

        const containers = [
            inventory,
            inventory.resources,
            inventory.stock,
            inventory.amounts,
            inventory.quantities,
            inventory.values
        ];

        for (const container of containers) {
            if (!container) continue;

            let candidate;
            if (typeof container.get === "function") {
                try {
                    candidate = container.get(resourceName);
                } catch (_) {
                    candidate = undefined;
                }
            }

            if (candidate === undefined) candidate = container[resourceName];

            const amount = this.readAmountValue(candidate);
            if (amount !== undefined) return amount;
        }

        return undefined;
    }

    canAfford(cost) {
        if (!cost || !this.owner?.inventory || typeof this.owner.inventory.has !== "function") {
            return false;
        }

        try {
            return Boolean(this.owner.inventory.has(cost));
        } catch (_) {
            return false;
        }
    }

    hasEconomicSurplus(cost, multiplier = 2) {
        if (!cost || typeof cost !== "object") return false;

        for (const resourceName in cost) {
            const amount = this.getResourceAmount(resourceName);
            if (amount === undefined) return false;
            if (amount < Number(cost[resourceName]) * multiplier) return false;
        }

        return true;
    }

    getResourcePriority(category, resourceId = undefined) {
        const amount = this.getResourceAmount(resourceId) ?? this.getResourceAmount(category);
        const isFood = category === "food";
        const target = isFood ? this.strategy.foodReserve : this.strategy.toolReserve;
        const base = isFood ? 16 : 12;

        // Sans méthode de lecture des stocks, on conserve une priorité
        // prudente : la nourriture avant les outils.
        if (amount === undefined) return base;

        if (amount <= 0) return base * 1.8;
        if (amount < target) return base * (1 + (target - amount) / target);
        if (amount > target * 2) return base * 0.35;
        return base * 0.75;
    }

    // ==================================================
    // GÉOMÉTRIE ET ÉVALUATION DES POUVOIRS
    // ==================================================

    getAffectedHexes(center, powerData) {
        const zone = powerData?.zone;

        if (zone?.type === "circle" && Number(zone.size) > 0) {
            return this.world.getHexesWithinRange(center, Number(zone.size)).filter(Boolean);
        }

        const hex = this.world.get(center.q, center.r);
        return hex ? [hex] : [];
    }

    getTargetEntities(entity, center, affectedUnits, powerData) {
        const effect = powerData?.effect;
        const result = [];

        for (const unit of affectedUnits) {
            const isAtCenter =
                unit.position.q === center.q &&
                unit.position.r === center.r;

            if (effect === "heal") {
                if (unit.owner === this.owner) result.push(unit.entity);
                continue;
            }

            if (effect === "boostPA") {
                if (unit.owner === this.owner && unit.entity !== entity) {
                    result.push(unit.entity);
                }
                continue;
            }

            if (effect === "ral") {
                if (this.isEnemy(unit.entity) && unit.entity !== entity) {
                    result.push(unit.entity);
                }
                continue;
            }

            if (["push", "transposition", "attract"].includes(effect)) {
                if (isAtCenter && unit.entity !== entity && this.isEnemy(unit.entity)) {
                    result.push(unit.entity);
                }
                continue;
            }

            if (
                Number(powerData?.damage) > 0 &&
                unit.entity !== entity &&
                this.isEnemy(unit.entity)
            ) {
                result.push(unit.entity);
            }
        }

        return result;
    }

    getThreatValue(entity) {
        const stats = this.ECS.CombatStats?.get(entity);
        if (!stats?.powers) return 0;

        let maximumDamage = 0;
        for (const powerName in stats.powers) {
            maximumDamage = Math.max(
                maximumDamage,
                Number(stats.powers[powerName]?.damage) || 0
            );
        }

        return maximumDamage * 0.8 + (Number(stats.actions) || 0) * 0.4;
    }

    getPushTravel(attackerPosition, target, powerData) {
        if (typeof this.world.findDirection !== "function") return 0;

        const direction = this.world.findDirection(attackerPosition, target.position);
        if (!direction) return 0;

        const distance = Math.max(0, Number(powerData.pushDistance) || 0);
        let travel = 0;

        for (let i = 1; i <= distance; i++) {
            const nextPosition = {
                q: target.position.q + direction.q * i,
                r: target.position.r + direction.r * i
            };

            if (!this.world.get(nextPosition.q, nextPosition.r)) break;
            if (this.isHexPositionOccupied(nextPosition, target.entity)) break;
            travel++;
        }

        return travel;
    }

    evaluatePower(entity, attackerPosition, center, units, powerData) {
        const effect = powerData?.effect;
        const damage = Math.max(0, Number(powerData?.damage) || 0);
        const attackerStats = this.ECS.CombatStats?.get(entity);
        let score = 0;

        // Dégâts directs : les éliminations valent nettement plus cher.
        if (damage > 0) {
            for (const unit of units) {
                if (unit.entity === entity) continue;

                const currentHP = this.getActualHP(unit.entity);
                const effectiveDamage = Math.min(damage, currentHP);
                const maximumHP = Number(unit.stats.hp) || currentHP || 1;

                if (this.isEnemy(unit.entity)) {
                    score += effectiveDamage * 2.5;
                    if (damage >= currentHP) {
                        score += 12 + this.getThreatValue(unit.entity);
                    }
                    score += (1 - currentHP / maximumHP) * 2;
                } else {
                    score -= effectiveDamage * 7;
                }
            }
        }

        // Effets de contrôle et de vol de vie.
        if (effect === "push" || effect === "lifesteal" || effect === "attract") {
            for (const unit of units) {
                if (unit.entity === entity) continue;

                if (this.isEnemy(unit.entity)) {
                    // Correction : getThreatValue reçoit bien l'entité,
                    // pas l'objet { entity, position, stats, owner }.
                    score += 5 + this.getThreatValue(unit.entity) * 0.5;
                } else if (effect === "push" || effect === "attract") {
                    score -= 10;
                }
            }

            if (effect === "lifesteal" && attackerStats) {
                const missingHP = Math.max(
                    0,
                    (Number(attackerStats.hp) || 0) - this.getActualHP(entity)
                );
                score += Math.min(damage, missingHP) * 1.5;
            }
        }

        // Soins : ne valoriser que les PV réellement manquants.
        if (effect === "heal") {
            const healAmount = Math.max(0, Number(powerData.healAmount) || 0);

            for (const unit of units) {
                const maximumHP = Number(unit.stats.hp) || this.getActualHP(unit.entity);
                const missingHP = Math.max(0, maximumHP - this.getActualHP(unit.entity));
                const effectiveHeal = Math.min(healAmount, missingHP);

                if (unit.owner === this.owner) {
                    const healthRatio = maximumHP > 0
                        ? this.getActualHP(unit.entity) / maximumHP
                        : 1;
                    score += effectiveHeal * 2.5;
                    if (healthRatio <= 0.35 && effectiveHeal > 0) score += 7;
                } else {
                    score -= effectiveHeal * 5;
                }
            }
        }

        if (effect === "boostPA") {
            for (const unit of units) {
                if (unit.entity === entity) continue;
                if (unit.owner === this.owner) {
                    score += 5 + this.getThreatValue(unit.entity) * 0.5;
                } else {
                    score -= 9;
                }
            }
        }

        if (effect === "ral") {
            for (const unit of units) {
                if (unit.entity === entity) continue;
                if (this.isEnemy(unit.entity)) {
                    score += 5 + this.getThreatValue(unit.entity);
                } else {
                    score -= 9;
                }
            }
        }

        if (effect === "push") {
            const target = units.find(unit =>
                unit.position.q === center.q && unit.position.r === center.r
            );

            if (target && target.entity !== entity) {
                if (this.isEnemy(target.entity)) {
                    score += 3 + this.getPushTravel(attackerPosition, target, powerData) * 2;
                } else {
                    score -= 10;
                }
            }
        }

        // Invocation : ne pas dépenser de ressources pour une invocation
        // économique si le nombre de campfires souhaité est déjà atteint.
        if (effect === "summon") {
            const summonsValue = this.ECS.Summons?.get(entity);
            const summons = Array.isArray(summonsValue) ? summonsValue : [];
            const maxSummons = Number(attackerStats?.amountOfSummons) || 0;
            const price = powerData.price;

            if (
                summons.length < maxSummons &&
                !this.isHexPositionOccupied(center) &&
                this.canAfford(price)
            ) {
                const summonName = powerData.summonName;

                if (summonName === "campfire") {
                    const desiredCampfires = this.getDesiredCampfireCount();
                    const currentCampfires = this.getCampfireCount();
                    if (currentCampfires < desiredCampfires) {
                        score += 14 + (desiredCampfires - currentCampfires) * 3;
                    }
                } else {
                    score += 5;
                    const enemyDistance = this.getNearestEnemyDistance(center);
                    if (Number.isFinite(enemyDistance)) {
                        score += Math.max(0, 3 - enemyDistance) * 1.5;
                    }
                }
            }
        }

        // Bond / saut : utiliser le déplacement s'il rapproche réellement du combat.
        if (effect === "jump" && !this.isHexPositionOccupied(center, entity)) {
            const oldDistance = this.getNearestEnemyDistance(attackerPosition);
            const newDistance = this.getNearestEnemyDistance(center);

            if (Number.isFinite(oldDistance) && Number.isFinite(newDistance)) {
                const improvement = oldDistance - newDistance;
                score += Math.max(0, improvement) * 3;
                if (newDistance <= 1 && improvement > 0) score += 5;
            }
        }

        return score;
    }

    getTargetting(entity, positionOverride = undefined) {
        const attackerPosition = positionOverride ?? this.ECS.Position?.get(entity);
        const stats = this.ECS.CombatStats?.get(entity);
        if (!attackerPosition || !stats?.powers) return undefined;

        let bestTargetting;
        let bestScore = 0;

        for (const powerName in stats.powers) {
            const powerData = stats.powers[powerName];
            const targetableHexes = this.world.getTargettableHexes(attackerPosition, powerData) ?? [];

            for (const targetHex of targetableHexes) {
                const center = { q: targetHex.q, r: targetHex.r };
                if (!this.world.get(center.q, center.r)) continue;

                const affectedHexes = this.getAffectedHexes(center, powerData);
                const units = this.getUnitsInHexes(affectedHexes);
                const score = this.evaluatePower(
                    entity,
                    attackerPosition,
                    center,
                    units,
                    powerData
                );

                if (score <= bestScore) continue;

                const targetEntities = this.getTargetEntities(entity, center, units, powerData);
                const targetEntity = units.find(unit =>
                    unit.position.q === center.q &&
                    unit.position.r === center.r &&
                    unit.entity !== entity &&
                    this.isEnemy(unit.entity)
                )?.entity;

                bestScore = score;
                bestTargetting = {
                    attackerPosition,
                    attacker: entity,
                    powerData,
                    targetableHexes,
                    targetHexPosition: center,
                    targetHex: this.world.get(center.q, center.r),
                    targetEntity,
                    targetEntities,
                    affectedHexes,
                    score
                };
            }
        }

        return bestTargetting;
    }

    // ==================================================
    // ÉCONOMIE ET RÉCOLTE
    // ==================================================

    getHarvestOptions(hex) {
        if (!hex?.resources) return [];

        const community = this.owner?.community;
        const options = [];

        for (const resource of hex.resources) {
            const actions = resource?.resourceData?.actions;
            if (!actions) continue;

            for (const actionName in actions) {
                const action = actions[actionName];
                const resourceData = Data.resources?.[action?.get];
                if (!resourceData) continue;

                const category = resourceData.category;
                if (category !== "food" && category !== "tool") continue;

                const requirementsMet =
                    !action.requiresOneOf ||
                    Boolean(community?.fillsConditions?.(action.requiresOneOf));

                if (!requirementsMet) continue;

                options.push({
                    resource,
                    actionName,
                    category,
                    score: this.getResourcePriority(category, action.get)
                });
            }
        }

        options.sort((a, b) => b.score - a.score);
        return options;
    }

    getHarvestOption(hex, harvester = undefined) {
        return this.getHarvestOptions(hex)[0];
    }

    harvest(harvester) {
        const position = this.ECS.Position?.get(harvester);
        if (!position) return false;

        const hex = this.world.get(position.q, position.r);
        const option = this.getHarvestOption(hex, harvester);
        if (!option) return false;

        this.actions.setOrder(
            hex,
            option.resource,
            option.actionName,
            harvester
        );

        return true;
    }

    getHarvestableHexes() {
        const result = [];
        for (const hex of this.world.hexesArray ?? []) {
            const option = this.getHarvestOption(hex);
            if (option) result.push({ hex, option });
        }
        return result;
    }

    getNearestHarvestDistance(position) {
        if (!position) return Infinity;

        let nearestDistance = Infinity;
        for (const { hex } of this.getHarvestableHexes()) {
            nearestDistance = Math.min(
                nearestDistance,
                World.getDistance(position, hex)
            );
        }
        return nearestDistance;
    }

    getDesiredHarvesterCount() {
        const resourceHexCount = this.getHarvestableHexes().length;
        if (resourceHexCount === 0) return 1;

        return Math.min(
            this.strategy.maxHarvesters,
            Math.max(
                this.strategy.minHarvesters,
                Math.ceil(resourceHexCount * this.strategy.harvestersPerResourceHex)
            )
        );
    }

    getDesiredCampfireCount() {
        const harvesters = this.getOwnedUnitCounts().harvesters;
        const target = Math.max(1, Math.ceil(harvesters / this.strategy.campfirePerHarvesters));
        return Math.min(this.strategy.maxCampfires, target);
    }

    getHarvestCrowdingPenalty(hex, entity, ownDistance) {
        let penalty = 0;
        const harvesters = this.getOwnedHarvesterPositions(entity);

        for (const other of harvesters) {
            const otherDistance = World.getDistance(other.position, hex);

            if (otherDistance === 0) {
                penalty += this.strategy.crowdingPenalty * 2;
            } else if (otherDistance <= ownDistance) {
                penalty += this.strategy.crowdingPenalty;
            } else if (otherDistance === ownDistance + 1) {
                penalty += 1.5;
            }
        }

        return penalty;
    }

    getBestHarvestDestinationScore(position, entity, harvestTargets) {
        let bestScore = -Infinity;

        for (const target of harvestTargets) {
            const distance = World.getDistance(position, target.hex);
            const resourceScore = target.option.score;
            const crowdingPenalty = this.getHarvestCrowdingPenalty(
                target.hex,
                entity,
                distance
            );

            let score = resourceScore - distance * this.strategy.harvestMoveWeight - crowdingPenalty;
            if (distance === 0) score += 8;
            bestScore = Math.max(bestScore, score);
        }

        return bestScore;
    }

    // ==================================================
    // DÉPLACEMENT
    // ==================================================

    getReachableHexes(entity) {
        const position = this.ECS.Position?.get(entity);
        const unitData = this.getUnitData(entity);
        if (!position) return [];

        // Comme dans l'IA d'origine, Data.units.range sert de portée de déplacement.
        const maxDistance = Math.max(1, Number(unitData?.range) || 1);
        const queue = [{ position, distance: 0 }];
        const visited = new Set([this.getHexKey(position)]);
        const result = [];

        let index = 0;
        while (index < queue.length) {
            const current = queue[index++];

            if (current.distance > 0) {
                const hex = this.world.get(current.position.q, current.position.r);
                if (hex) result.push({ hex, distance: current.distance });
            }

            if (current.distance >= maxDistance) continue;

            const neighbors = World.getNeighbors(current.position.q, current.position.r);
            for (const neighbor of neighbors) {
                const key = this.getHexKey(neighbor);
                if (visited.has(key)) continue;
                if (!this.world.get(neighbor.q, neighbor.r)) continue;
                if (this.isHexPositionOccupied(neighbor, entity)) continue;

                visited.add(key);
                queue.push({
                    position: neighbor,
                    distance: current.distance + 1
                });
            }
        }

        return result;
    }

    getBestMove(entity) {
        const position = this.ECS.Position?.get(entity);
        const reachableHexes = this.getReachableHexes(entity);
        const unitData = this.getUnitData(entity);
        if (!position || reachableHexes.length === 0) return undefined;

        const isHarvester = unitData?.isHarvester === true;
        let bestHex;
        let bestScore = -Infinity;

        if (isHarvester) {
            const harvestTargets = this.getHarvestableHexes();

            // Une unité économique évite les combats et cherche un gisement
            // qui n'est pas déjà mieux desservi par un autre récolteur.
            for (const candidate of reachableHexes) {
                const candidatePosition = {
                    q: candidate.hex.q,
                    r: candidate.hex.r
                };

                let score;
                if (harvestTargets.length > 0) {
                    score = this.getBestHarvestDestinationScore(
                        candidatePosition,
                        entity,
                        harvestTargets
                    );
                } else {
                    score = -candidate.distance;
                }

                const enemyDistance = this.getNearestEnemyDistance(candidatePosition);
                if (enemyDistance <= this.strategy.dangerRadius) {
                    score -= (this.strategy.dangerRadius + 1 - enemyDistance) * 8;
                }

                score -= candidate.distance * 0.35;

                if (score > bestScore) {
                    bestScore = score;
                    bestHex = candidate.hex;
                }
            }

            if (!harvestTargets.length && bestScore < 0) {
                return reachableHexes[Math.floor(Math.random() * reachableHexes.length)]?.hex;
            }

            return bestHex;
        }

        const currentEnemyDistance = this.getNearestEnemyDistance(position);

        for (const candidate of reachableHexes) {
            const candidatePosition = {
                q: candidate.hex.q,
                r: candidate.hex.r
            };

            const enemyDistance = this.getNearestEnemyDistance(candidatePosition);
            const attackPotential = this.getTargetting(entity, candidatePosition)?.score ?? 0;
            const advance = Number.isFinite(currentEnemyDistance) && Number.isFinite(enemyDistance)
                ? currentEnemyDistance - enemyDistance
                : 0;

            let score = attackPotential * 1.2 + advance * 2 - candidate.distance * 0.25;
            if (enemyDistance <= 1) score -= 5;

            if (score > bestScore) {
                bestScore = score;
                bestHex = candidate.hex;
            }
        }

        if (bestScore <= 0 && !Number.isFinite(currentEnemyDistance)) {
            return reachableHexes[Math.floor(Math.random() * reachableHexes.length)]?.hex;
        }

        return bestHex;
    }

    roam(entity) {
        const destinationHex = this.getBestMove(entity);
        if (!destinationHex) return false;

        this.actions.setMove(entity, destinationHex);
        return true;
    }

    // ==================================================
    // STRATÉGIE DE PRODUCTION
    // ==================================================

    getStrategicEnemyDistance() {
        let nearest = Infinity;
        let foundFriendlyPosition = false;

        this.ECS.Position?.forEach((position, entity) => {
            if (!this.isFriendly(entity)) return;

            const name = this.getUnitName(entity);
            const data = this.getUnitData(entity);
            if (name !== "campfire" && data?.isHarvester !== true) return;

            foundFriendlyPosition = true;
            nearest = Math.min(nearest, this.getNearestEnemyDistance(position, entity));
        });

        if (!foundFriendlyPosition && this.owner?.startHexPosition) {
            nearest = this.getNearestEnemyDistance(this.owner.startHexPosition);
        }

        return nearest;
    }

    getCombatProductionOrder() {
        // Le fighter offre le meilleur profil défensif général parmi
        // les unités fournies. L'archer est un bon deuxième choix.
        return ["fighter", "archer", "berserker", "healer", "hunter"];
    }

    getProductionOrder(counts, pressure, desiredHarvesters) {
        const order = [];
        const emergency = pressure <= 2;
        const moderateThreat = pressure <= 6;
        const desiredDefenders = emergency ? 2 : 1;

        if (emergency && counts.defenders < desiredDefenders) {
            order.push(...this.getCombatProductionOrder());
        }

        if (counts.harvesters < desiredHarvesters) {
            // Harvester en premier : 4 actions, contre 2 pour le druide.
            order.push("harvester", "druid");
        }

        if (moderateThreat && counts.defenders < desiredDefenders) {
            order.push(...this.getCombatProductionOrder());
        }

        // Un petit surplus de récolteurs n'est autorisé qu'avec des stocks
        // réellement lisibles et confortables. Sans API de lecture fiable,
        // l'IA s'arrête au quota au lieu de vider son inventaire à l'aveugle.
        if (
            counts.harvesters < desiredHarvesters + this.strategy.extraHarvesterLimit &&
            this.hasEconomicSurplus(Data.units?.harvester?.unitPrice, 2.5)
        ) {
            order.push("harvester", "druid");
        }

        return [...new Set(order)];
    }

    chooseUnitToProduce(counts, pressure, desiredHarvesters, creatableNames) {
        const allowed = new Set(creatableNames);
        const order = this.getProductionOrder(counts, pressure, desiredHarvesters);

        for (const unitName of order) {
            if (!allowed.has(unitName)) continue;

            const unitData = Data.units?.[unitName];
            if (!unitData?.unitPrice) continue;
            if (!this.canAfford(unitData.unitPrice)) continue;

            return unitName;
        }

        return undefined;
    }

    createUnits() {
        const createdUnits = [];

        if (!this.owner?.startHexPosition) return createdUnits;

        // Conserver la condition de placement de la version originale.
        // Elle évite de lancer une production lorsque la case de départ
        // est déjà occupée par une entité bloquante.
        if (this.isHexPositionOccupied(this.owner.startHexPosition)) {
            return createdUnits;
        }

        const creatableNames = Array.isArray(Data.creatableUnits)
            ? Data.creatableUnits
            : Object.keys(Data.units ?? {});

        const counts = this.getOwnedUnitCounts();
        const desiredHarvesters = this.getDesiredHarvesterCount();
        const pressure = this.getStrategicEnemyDistance();
        const unitsPerTurn = Math.max(1, Number(Settings?.unitsPerTurn) || 1);

        this.ECS.UnitsCreated?.forEach((unitsCreated, campfire) => {
            if (!this.isFriendly(campfire)) return;
            if ((Number(unitsCreated) || 0) >= unitsPerTurn) return;

            const unitName = this.chooseUnitToProduce(
                counts,
                pressure,
                desiredHarvesters,
                creatableNames
            );

            if (!unitName) return;

            const newUnit = this.actions.createUnit(unitName, this.owner, campfire);
            if (newUnit === undefined || newUnit === null) return;

            createdUnits.push(newUnit);

            const data = Data.units?.[unitName];
            counts.total++;
            counts.byName[unitName] = (counts.byName[unitName] ?? 0) + 1;

            if (data?.isHarvester === true) {
                counts.harvesters++;
            } else if (unitName !== "campfire") {
                counts.defenders++;
            }
        });

        return createdUnits;
    }

    // ==================================================
    // PRISE DE DÉCISION
    // ==================================================

    usePower(entity, targetting) {
        if (!targetting || targetting.score <= 0) return false;

        this.actions.setPower(targetting.targetHexPosition, targetting);
        return true;
    }

    takeAction(entity) {
        const unitData = this.getUnitData(entity);
        const targetting = this.getTargetting(entity);

        if (unitData?.isHarvester === true) {
            const position = this.ECS.Position?.get(entity);
            const enemyDistance = this.getNearestEnemyDistance(position, entity);

            // Un récolteur ne se bat qu'en cas de danger proche ou de vraie
            // opportunité tactique. Sinon, son action sert à l'économie.
            const emergency = enemyDistance <= this.strategy.emergencyRadius;
            const threatened = enemyDistance <= this.strategy.dangerRadius;

            if (emergency && this.usePower(entity, targetting)) return true;

            if (this.harvest(entity)) return true;

            // L'extension d'un campfire est une action économique utile,
            // même lorsque le récolteur n'est pas sur un gisement.
            if (
                targetting?.powerData?.effect === "summon" &&
                targetting.powerData.summonName === "campfire" &&
                targetting.score > 0
            ) {
                return this.usePower(entity, targetting);
            }

            if (threatened && targetting?.score >= 18 && this.usePower(entity, targetting)) {
                return true;
            }

            return this.roam(entity);
        }

        // Les unités militaires et de soutien gardent une logique tactique.
        if (this.usePower(entity, targetting)) return true;

        return this.roam(entity);
    }

    act(entities) {
        const activeEntities = [
            ...new Set([
                ...(entities ?? []),
                ...this.createUnits()
            ])
        ];

        for (let pass = 0; pass < this.maxActionPasses; pass++) {
            let actionConsumed = false;

            for (const entity of activeEntities) {
                const before = this.ECS.Available?.get(entity) ?? 0;
                if (before <= 0) continue;

                this.takeAction(entity);

                const after = this.ECS.Available?.get(entity) ?? before;
                if (after < before) actionConsumed = true;
            }

            // Certaines actions ne consomment pas immédiatement les PA.
            // On laisse alors la prochaine actualisation rappeler l'IA.
            if (!actionConsumed) break;
        }
    }

    clean() {
        // Réservé à la suppression future des ordres invalides.
    }
}
