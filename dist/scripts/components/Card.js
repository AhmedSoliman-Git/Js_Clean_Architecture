export class Card {
    constructor() {
        this._template = document.getElementById("card_temp");
    }
    createCard(product) {
        const content = document.importNode(this._template.content, true);
        const element = content.firstElementChild;
        element.id = String(product.id);
        element.querySelector(".card_id").textContent =
            "ID CODE : " + String(product.id);
        element.querySelector(".card_title").innerHTML = product.title;
        element.querySelector("img").src = product.category.image;
        element.querySelector(".card_price").textContent =
            "Price " + String(product.price) + "$";
        element.querySelector(".card_category").innerHTML =
            product.category.name == "QueryreteFailedError" ? "Not categored" : product.category.name;
        element.querySelector(".quantity").innerHTML = String(product.quantity);
        return element;
    }
}
//# sourceMappingURL=Card.js.map