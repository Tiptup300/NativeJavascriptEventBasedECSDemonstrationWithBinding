class EntityManager {
   constructor() {
      this.nextId = 1; // Auto-increment entity IDs
      this.entities = new Map(); // Map<entityId, Map<componentClass, component>>
   }

   /**
    * Create a new entity and return its ID
    */
   createEntity() {
      const id = this.nextId++;
      this.entities.set(id, new Map());
      return id;
   }

   /**
    * Add a component to an entity
    * @param {number} entityId
    * @param {class} componentClass
    * @param {any} componentInstance
    */
   addComponent(entityId, componentClass, componentInstance) {
      if (!this.entities.has(entityId)) {
         throw new Error(`Entity ${entityId} does not exist`);
      }
      this.entities.get(entityId).set(componentClass, componentInstance);
   }

   /**
    * Get a specific component from an entity
    * @param {number} entityId
    * @param {class} componentClass
    * @returns component instance or undefined
    */
   getComponent(entityId, componentClass) {
      const components = this.entities.get(entityId);
      return components ? components.get(componentClass) : undefined;
   }

   /**
    * Remove a component from an entity
    * @param {number} entityId
    * @param {class} componentClass
    */
   removeComponent(entityId, componentClass) {
      const components = this.entities.get(entityId);
      if (components) {
         components.delete(componentClass);
      }
   }

   /**
    * Delete an entity entirely (removes all components)
    * @param {number} entityId
    */
   deleteEntity(entityId) {
      this.entities.delete(entityId);
   }

   /**
    * Get all entity IDs that have all specified component classes
    * @param  {...class} componentClasses
    * @returns {number[]} array of entity IDs
    */
   getEntitiesWithComponents(...componentClasses) {
      const results = [];
      for (const [id, components] of this.entities.entries()) {
         if (componentClasses.every((cls) => components.has(cls))) {
            results.push(id);
         }
      }
      return results;
   }
}
