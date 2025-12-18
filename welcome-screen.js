class WelcomeScreen {
   constructor({ parent, entityManager, clickSystem, bindingSystem }) {
      this.parent = parent;
      this.em = entityManager;
      this.clickSystem = clickSystem;
      this.bindingSystem = bindingSystem;

      this.buttonFactory = new ButtonFactory(this.em, this.clickSystem);
      this.textBoxFactory = new TextBoxFactory(this.em, this.bindingSystem);
      this.checkboxFactory = new CheckboxFactory(this.em, this.bindingSystem);

      this.entities = []; // Track buttons
      this.rootElement = null; // Screen wrapper
      this.usernameEntity = null;
      this.rememberEntity = null;
   }

   onLoad() {
      // Root wrapper
      this.rootElement = document.createElement("div");
      this.rootElement.classList.add("welcome-screen");
      this.rootElement.innerHTML = `
      <h1>Welcome!</h1>
      <p>Intro icon goes here</p>
    `;
      this.parent.appendChild(this.rootElement);

      // --- Username TextBox ---
      this.usernameEntity = this.textBoxFactory.createTextBox({
         parent: this.rootElement,
         initialValue: "",
      });

      // --- Remember Me Checkbox ---
      this.rememberEntity = this.checkboxFactory.createCheckbox({
         parent: this.rootElement,
         initialValue: false,
         label: "Remember Me",
      });

      // --- Login Button ---
      const loginEntity = this.buttonFactory.createButton({
         text: "Login",
         parent: this.rootElement,
         onClick: () => {
            const username = this.em.getComponent(
               this.usernameEntity,
               BindableProperty
            ).value;
            const remember = this.em.getComponent(
               this.rememberEntity,
               BindableProperty
            ).value;
            console.log("Login clicked:", { username, remember });
         },
      });
      this.entities.push(loginEntity);

      // --- Exit Button ---
      const exitEntity = this.buttonFactory.createButton({
         text: "Exit",
         parent: this.rootElement,
         onClick: () => (window.location.href = "https://www.google.com"),
      });
      this.entities.push(exitEntity);
   }

   onUnload() {
      if (this.rootElement && this.parent.contains(this.rootElement)) {
         this.parent.removeChild(this.rootElement);
      }
   }

   dispose() {
      // Dispose buttons
      this.entities.forEach((entityId) => {
         const domComp = this.em.getComponent(entityId, DomElementComponent);
         if (domComp && domComp.element) domComp.element.remove();
         this.em.entities.delete(entityId);
      });
      this.entities = [];

      // Dispose username TextBox
      if (this.usernameEntity) {
         const domComp = this.em.getComponent(
            this.usernameEntity,
            DomBindComponent
         );
         if (domComp && domComp.element) domComp.element.remove();
         this.em.entities.delete(this.usernameEntity);
         this.usernameEntity = null;
      }

      // Dispose Remember Me checkbox
      if (this.rememberEntity) {
         const domComp = this.em.getComponent(
            this.rememberEntity,
            DomBindComponent
         );
         if (domComp && domComp.element) domComp.element.remove();
         this.em.entities.delete(this.rememberEntity);
         this.rememberEntity = null;
      }

      this.rootElement = null;
   }
}
