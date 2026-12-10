import { emptyMeme, getImagesPromise } from "./ressources.js";
export const routeRegex=/\/editor(\/(?<memeid>\d*))?/
let currentMeme = { ...emptyMeme };
export function loadEditor() {
  const article = document.querySelector("article");
  const match=routeRegex.exec(location.pathname)
    let memeid
if(match){
memeid=Number(match.groups.memeid)

}
else{
  article.innerHTML='<h1>Erreur chemin invalide</h1>'
  return ;
}
  //appel reseau + transformation du resultat en text
  const appelReseau = fetch("/pages/editor.html").then(function (resp) {
    return resp.text();
  });
  //depuis le resultat transformé , une fois fiini effecture le changement de contenu
  appelReseau.then(function (html) {
    
    article.innerHTML = html;
    fillSelect();
    document.forms["meme-form"]
      .querySelectorAll("input, select")
      .forEach((input) => {
        input.addEventListener("input", (evt) => {
          if (evt.target.type === "checkbox") {
            //acces par checked
            currentMeme[evt.target.name] = evt.target.checked;
          } else {
            //acces par value
            if (evt.target.name === "image")
              currentMeme.imageId = Number(evt.target.value);
            else currentMeme[evt.target.name] = evt.target.value;
          }
          renderSvg(currentMeme);
        });
      });
  });
}

function fillSelect() {
  //recuperation du select
  const select = document.forms["meme-form"]["image"];
  //vidange du select
  select.innerHTML = '<option value="-1">no image</option>';
  //depuis les images de ressources, lorsqu'elle sont chargé
  const imgPromise = getImagesPromise();
  imgPromise.then(function (images) {
    //parcours du tableau
    images.forEach(function (image) {
      // pour chaque element =>
      console.log(image);
      // dans le select j'ajoute <option value='image.id'>image.titre</option>
      //  select.innerHTML+='<option value='+image.id+'>'+image.name+'</option>'
      const opt = document.createElement("option");
      opt.value = image.id;
      opt.innerHTML = image.name;
      select.appendChild(opt);
    });
    fillInputs(currentMeme);
    renderSvg(currentMeme);
  });
}
/**
 *
 * @param {object} meme le meme a afficher dans les inputs du formulaire
 */
function fillInputs(meme) {
  const form = document.forms["meme-form"];
  //a chaque champs
  form["titre"].value = meme.titre;
  form["image"].value = meme.imageId;
  form["fontSize"].value = meme.fontSize;
  form["fontWeight"].value = meme.fontWeight;
  form["x"].value = meme.x;
  form["y"].value = meme.y;
  form["text"].value = meme.titre;
  form["frameSizeX"].value = meme.frameSizeX;
  form["frameSizeY"].value = meme.frameSizeY;

  form["underline"].checked = meme.underline;
  form["italic"].checked = meme.italic;

  //valeur du champs = la valeur pour le meme
}

function renderSvg(meme) {
  const svg = document.querySelector("article #viewer svg");
  const imagesPr = getImagesPromise();
  const text = svg.querySelector("text");
  imagesPr.then((images) => {
    let imageTag = svg.querySelector("image");
    const img = images.find((value) => {
      return value.id === meme.imageId;
    });
    if (imageTag) {
      imageTag.remove();
    }
    if (img) {
      imageTag = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "image",
      );
      imageTag.setAttribute("href", img.url);
      svg.insertBefore(imageTag,text);
      svg.setAttribute('viewBox', `${-meme.frameSizeX} ${-meme.frameSizeY} ${img.w+(2*meme.frameSizeX)} ${img.h+(2*meme.frameSizeY)}`)
    } else {
      console.log("selection");
    }
    console.log(image);
  });

  text.innerHTML = meme.text;
  text.style.fontWeight = meme.fontWeight;
  text.style.fontSize = meme.fontSize;
  text.setAttribute("x", meme.x);
  text.setAttribute("y", meme.y);
  text.setAttribute("fill", meme.color);
  text.setAttribute("text-decoration", meme.underline ? "underline" : "none");
  text.setAttribute("font-style", meme.italic ? "italic" : "normal");
}
