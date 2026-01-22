import { ProductType } from "../utils/ProductType.js";
import { Card } from "../components/Card.js";
import { productStore } from "./ProjectListener.js";

class ProjectState {
  private static _instance: ProjectState;
  private _cards: ProductType[] = [];

  constructor() {}
  public static _getInstance() {
    if (!this._instance) {
      this._instance = new ProjectState();
    }
    return this._instance;
  }
  public async getItems(father: HTMLDivElement) {
    const FetchedData = await this.FetchData();
    this._cards.push(FetchedData);
    const cardsData = this._cards.flat();
    const localData = this.getLocalStorageData() ?? [];
    const mainData = localData?.length ? localData : await this.FetchData();
    this.setLocalStorage(cardsData);
    //////////////////////////////////////
    mainData.forEach((item: ProductType) => {
      // const storedQuantity = localData.find((el)=> el.id == item.id)
      item.quantity ??= 0;
      const card = this.cardFactory().createCard(item);
      father.append(card);
      const btn = card.querySelector(".add_item")! as HTMLButtonElement;
      const decreaseButton = card.querySelector(
        ".clear_item"
      ) as HTMLButtonElement;
      const quantity = card.querySelector(".quantity") as HTMLSpanElement;
      productStore.subscribe(() => {
        quantity.textContent = item.quantity.toString();
      });
      this.defineButton(btn, mainData, item.id, "increase");
      this.defineButton(decreaseButton, mainData, item.id, "decrease");
    });
  }
    //////////////////////////////////////

  public cardFactory() {
    const card = new Card();
    return card;
  }

  public addItem(products: ProductType[], product_id: number) {
    console.log(products);
    const item = products.find((el) => el.id == product_id);
    if (!item) return;
    else if (item) item.quantity++;
    this.setLocalStorage(products);
    productStore.notify();
  }
    //////////////////////////////////////

  public decreaseItem(products: ProductType[], product_id: number) {
    console.log(products);
    const item = products.find((el) => el.id == product_id);
    if (!item) return;
    else if (item.quantity > 0) item.quantity--;
    else if (item.quantity === 0) return;
    this.setLocalStorage(products);
    productStore.notify();
  }
    //////////////////////////////////////

  public defineButton(
    btn: HTMLButtonElement,
    data: ProductType[],
    itemId: number,
    type: "increase" | "decrease"
  ) {
    if (type == "decrease") {
      btn.addEventListener("click", () => {
        this.decreaseItem(data, itemId);
      });
    } else {
      btn.addEventListener("click", () => {
        this.addItem(data, itemId);
      });
    }
  }
    //////////////////////////////////////

  public async FetchData() {
    const response = await fetch("https://api.escuelajs.co/api/v1/products");
    const data = await response.json();
    return data;
  }
    //////////////////////////////////////

  public setLocalStorage(data: ProductType[]) {
    window.localStorage.setItem("data", JSON.stringify(data));
  }
      //////////////////////////////////////

  public getLocalStorageData() {
    const data: ProductType[] = JSON.parse(
      window.localStorage.getItem("data")!
    );
    return data;
  }
      //////////////////////////////////////

}
export const projectState = ProjectState._getInstance();
