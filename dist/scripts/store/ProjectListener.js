class ProductListener {
    constructor() {
        this.listeners = [];
    }
    subscribe(fn) {
        this.listeners.push(fn);
    }
    notify() {
        this.listeners.forEach((fn) => fn());
    }
}
export const productStore = new ProductListener();
//# sourceMappingURL=ProjectListener.js.map