"use strict";

class ActionSystem {
    constructor(world, ECS) {
        this.world = world;
        this.ECS = ECS;
    }

    action(hex, resource, actionName, entity) {
        let harvesterPosition = this.ECS.Position.get(entity);
        if (hex.q === harvesterPosition.q && hex.r === harvesterPosition.r && resource.isAvailable) {
            let resourceName = resource.resourceData.resourceName;
            let owner = this.ECS.Owner.get(entity);
            let get = resource.resourceData.actions[actionName].get; // which resource does the action "get" (harvest)
            let knowledges = resource.resourceData.actions[actionName].learn;
            let masters = owner.community.doesKnowEverything(knowledges);
            owner.inventory.add(Data.resources[get]); // on ajoute la ressource à l'inventaire
            hex.harvest(resourceName, masters); // on ajoute la fatigue à la tuile
            if (resource.resourceData.resourceName !== get) {
                let newResourceData = Data.resources[get];
                hex.addResource(newResourceData); // si la ressource get n'est pas sur la tuile, on l'ajoute
            }
            if (knowledges !== undefined) {
                owner.community.learn(knowledges);
            }
        }
    }
    update(entity) {
        const order = this.ECS.Order.get(entity);
        const actualActions = this.ECS.Available.get(entity);
        if (actualActions > 0) {
            this.action(order.hex, order.resource, order.actionName, entity);
            this.ECS.Available.set(entity, actualActions - 1);
        }
    }
}