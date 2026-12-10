import { loadthumbnail } from "./thumbnail.js";
import { loadEditor, routeRegex } from "./editor.js";

export function ManageRoute() {
  const path = location.pathname;
  if (routeRegex.exec(path))
  {
    console.log("chargement /editor");
    loadEditor();
  } else if (path === "/thumbnail") {
    console.log("chargement /thumnail");
    loadthumbnail();
  } else {
    console.log("chargement /");
  }
}
