class TextBoxFactory {
   constructor(entityManager, bindingSystem) {
      this.em = entityManager;
      this.bindingSystem = bindingSystem;
   }

   /**
    * Creates a bound textbox
    * @param {Object} options
    * @param {string} options.initialValue - initial text
    * @param {HTMLElement} options.parent - parent DOM element
    * @returns {number} entityId
    */
   createTextBox({ initialValue = "", parent = document.body } = {}) {
      const input = document.createElement("input");
      input.type = "text";
      parent.appendChild(input);

      // Create ECS entity
      const entityId = this.em.createEntity();

      // Create bindable property
      const bindProp = new BindableProperty(initialValue);
      this.em.addComponent(entityId, BindableProperty, bindProp);

      // Add DOM binding component
      const domBindComp = new DomBindComponent(input);
      this.em.addComponent(entityId, DomBindComponent, domBindComp);

      // Register with binding system for two-way binding
      this.bindingSystem.register(entityId, bindProp, domBindComp);

      return entityId;
   }
}
