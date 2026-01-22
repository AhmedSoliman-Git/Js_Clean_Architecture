type Listener = () => void;

class ProductListener {
  private listeners: Listener[] = [];

  subscribe(fn: Listener) {
    this.listeners.push(fn);
  }

  notify() {
    this.listeners.forEach((fn) => fn());
  }
}

export const productStore = new ProductListener();
