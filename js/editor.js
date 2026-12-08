function loadEditor() {
    //appel reseau + transformation du resultat en text
  const appelReseau = fetch("/pages/editor.html").then(function (resp) {
    return resp.text();
  });
  //depuis le resultat transformé , une fois fini effecture le changement de contenu
  appelReseau.then(function (html) {
    const article = document.querySelector("article");
    article.innerHTML = html;
  });
}

document.addEventListener("DOMContentLoaded", loadEditor);
