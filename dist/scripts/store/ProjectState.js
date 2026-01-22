var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { Card } from "../components/Card.js";
import { productStore } from "./ProjectListener.js";
class ProjectState {
    constructor() {
        this._cards = [];
    }
    static _getInstance() {
        if (!this._instance) {
            this._instance = new ProjectState();
        }
        return this._instance;
    }
    getItems(father) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            const FetchedData = yield this.FetchData();
            this._cards.push(FetchedData);
            const cardsData = this._cards.flat();
            const localData = (_a = this.getLocalStorageData()) !== null && _a !== void 0 ? _a : [];
            const mainData = (localData === null || localData === void 0 ? void 0 : localData.length) ? localData : yield this.FetchData();
            this.setLocalStorage(cardsData);
            mainData.forEach((item) => {
                var _a;
                (_a = item.quantity) !== null && _a !== void 0 ? _a : (item.quantity = 0);
                const card = this.cardFactory().createCard(item);
                father.append(card);
                const btn = card.querySelector(".add_item");
                const decreaseButton = card.querySelector(".clear_item");
                const quantity = card.querySelector(".quantity");
                productStore.subscribe(() => {
                    quantity.textContent = item.quantity.toString();
                });
                this.defineButton(btn, mainData, item.id, "increase");
                this.defineButton(decreaseButton, mainData, item.id, "decrease");
            });
        });
    }
    cardFactory() {
        const card = new Card();
        return card;
    }
    addItem(products, product_id) {
        console.log(products);
        const item = products.find((el) => el.id == product_id);
        if (!item)
            return;
        else if (item)
            item.quantity++;
        this.setLocalStorage(products);
        productStore.notify();
    }
    decreaseItem(products, product_id) {
        console.log(products);
        const item = products.find((el) => el.id == product_id);
        if (!item)
            return;
        else if (item.quantity > 0)
            item.quantity--;
        else if (item.quantity === 0)
            return;
        this.setLocalStorage(products);
        productStore.notify();
    }
    defineButton(btn, data, itemId, type) {
        if (type == "decrease") {
            btn.addEventListener("click", () => {
                this.decreaseItem(data, itemId);
            });
        }
        else {
            btn.addEventListener("click", () => {
                this.addItem(data, itemId);
            });
        }
    }
    FetchData() {
        return __awaiter(this, void 0, void 0, function* () {
            const response = yield fetch("https://api.escuelajs.co/api/v1/products");
            const data = yield response.json();
            return data;
        });
    }
    setLocalStorage(data) {
        window.localStorage.setItem("data", JSON.stringify(data));
    }
    getLocalStorageData() {
        const data = JSON.parse(window.localStorage.getItem("data"));
        return data;
    }
}
export const projectState = ProjectState._getInstance();
//# sourceMappingURL=ProjectState.js.map