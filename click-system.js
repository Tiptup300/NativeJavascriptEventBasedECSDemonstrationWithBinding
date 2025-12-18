class ClickSystem {
   constructor(entityManager) {
      this.em = entityManager;
   }

   /**
    * Register all entities that have both DomElementComponent and ClickHandlerComponent
    */
   registerClicks() {
      const entities = this.em.getEntitiesWithComponents(
         DomElementComponent,
         ClickHandlerComponent
      );
      entities.forEach((entity) => this.registerEntity(entity));
   }

   /**
    * Register a single entity
    * @param {number} entityId
    */
   registerEntity(entityId) {
      const domComp = this.em.getComponent(entityId, DomElementComponent);
      const clickComp = this.em.getComponent(entityId, ClickHandlerComponent);

      if (!domComp || !clickComp) return;

      domComp.element.addEventListener("click", (event) => {
         clickComp.handler(event, entityId);
      });
   }
}
