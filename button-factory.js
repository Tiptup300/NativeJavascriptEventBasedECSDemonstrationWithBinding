class ButtonFactory {
   constructor(entityManager, clickSystem) {
      this.em = entityManager;
      this.clickSystem = clickSystem;
   }

   /**
    * Creates a button ECS entity
    * @param {Object} options
    * @param {string} options.text - Button label
    * @param {HTMLElement} options.parent - Parent DOM element
    * @param {function} options.onClick - Click handler
    * @returns {number} entityId
    */
   createButton({ text, parent = document.body, onClick }) {
      const btn = document.createElement("button");
      btn.textContent = text;
      parent.appendChild(btn);

      const entity = this.em.createEntity();

      // Attach components
      this.em.addComponent(
         entity,
         DomElementComponent,
         new DomElementComponent(btn)
      );
      this.em.addComponent(
         entity,
         ClickHandlerComponent,
         new ClickHandlerComponent(onClick)
      );

      // Automatically register click with ClickSystem
      this.clickSystem.registerEntity(entity);

      return entity;
   }
}
