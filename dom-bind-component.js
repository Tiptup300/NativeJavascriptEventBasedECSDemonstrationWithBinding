class DomBindComponent {
   constructor(element, propertyName = "value") {
      this.element = element; // DOM element to bind
      this.propertyName = propertyName; // Property to sync (e.g., "value" for input)
   }
}
