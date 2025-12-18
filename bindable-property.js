class BindableProperty {
   constructor(initialValue) {
      this._value = initialValue;
      this.listeners = new Set(); // Functions to notify when value changes
   }

   set value(newValue) {
      if (this._value !== newValue) {
         this._value = newValue;
         this.listeners.forEach((fn) => fn(newValue)); // Notify all subscribers
      }
   }

   get value() {
      return this._value;
   }

   subscribe(fn) {
      this.listeners.add(fn);
      fn(this._value); // Immediately notify with current value
   }

   unsubscribe(fn) {
      this.listeners.delete(fn);
   }
}
