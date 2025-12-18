class CheckboxFactory {
   constructor(entityManager, bindingSystem) {
      this.em = entityManager;
      this.bindingSystem = bindingSystem;
   }

   /**
    * Creates a bound checkbox
    * @param {Object} options
    * @param {boolean} options.initialValue - initial checked state
    * @param {HTMLElement} options.parent - parent DOM element
    * @param {string} options.label - optional label text
    * @returns {number} entityId
    */
   createCheckbox({
      initialValue = false,
      parent = document.body,
      label = "",
   } = {}) {
      // Create wrapper for checkbox + label
      const wrapper = document.createElement("label");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = initialValue;

      wrapper.appendChild(checkbox);

      if (label) {
         const textNode = document.createTextNode(" " + label);
         wrapper.appendChild(textNode);
      }

      parent.appendChild(wrapper);

      // Create ECS entity
      const entityId = this.em.createEntity();

      // Create bindable property
      const bindProp = new BindableProperty(initialValue);
      this.em.addComponent(entityId, BindableProperty, bindProp);

      // Add DOM binding component (sync 'checked' property)
      const domBindComp = new DomBindComponent(checkbox, "checked");
      this.em.addComponent(entityId, DomBindComponent, domBindComp);

      // Register two-way binding
      this.bindingSystem.register(entityId, bindProp, domBindComp);

      return entityId;
   }
}
