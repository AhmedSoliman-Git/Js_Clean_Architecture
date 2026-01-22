import { projectState } from "../store/ProjectState.js";
export class Cards {
    constructor() {
        this._template = document.getElementById("cards_container");
        this._hostId = document.getElementById("app");
        const templateContent = document.importNode(this._template.content, true);
        this._con = templateContent.firstElementChild;
        this._hostId.insertAdjacentElement("afterbegin", this._con);
        projectState.getItems(this._con);
    }
}
//# sourceMappingURL=Cards.js.map