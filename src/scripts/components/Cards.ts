import { projectState } from "../store/ProjectState.js";

export class Cards {
  private _template: HTMLTemplateElement;
  private _hostId: HTMLDivElement;
  private _con: HTMLDivElement;

  
  constructor() {
    this._template = document.getElementById(
      "cards_container"
    )! as HTMLTemplateElement;
    this._hostId = document.getElementById("app")! as HTMLDivElement;
    const templateContent = document.importNode(this._template.content, true);
    this._con = templateContent.firstElementChild! as HTMLDivElement;
    this._hostId.insertAdjacentElement("afterbegin", this._con);
    projectState.getItems(this._con);
  }

}
