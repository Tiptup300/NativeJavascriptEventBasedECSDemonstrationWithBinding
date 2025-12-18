class BindingSystem {
   constructor(entityManager) {
      this.em = entityManager;
   }

   register(entityId, bindPropComp, domComp) {
      // Update DOM whenever property changes
      bindPropComp.subscribe((val) => {
         domComp.element[domComp.propertyName] = val;
      });

      // Update property when DOM changes (two-way)
      domComp.element.addEventListener("input", (e) => {
         bindPropComp.value = e.target[domComp.propertyName];
      });
   }
}
