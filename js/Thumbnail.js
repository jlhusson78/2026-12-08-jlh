import { getAllPromises } from "./ressources.js";

export function loadthumbnail() {
  const chercheadresse = fetch("/pages/thumbnail.html").then(
    function (response) {
      return response.text();
    },
  );

  chercheadresse.then(function (html) {
    document.querySelector("article").innerHTML = html;
    const allPromise = getAllPromises();
    allPromise.then((datas) => {
      initThumbnailContent(datas.memes, datas.images);
    });
  });
}

function initThumbnailContent(memes, images) {
  const aLinkMeme = document.querySelector("#meme-demo");
  memes.forEach((meme) => {
    const img = images.find((image) => image.id === meme.imageId);
    ////manipulation du dom

    // clone du noeud de demo
    const newALinkMeme = aLinkMeme.cloneNode(true);
    //modification de l'id => meme-${meme.id}
    newALinkMeme.id = `meme-${meme.id}`;

    //modification du liens href => /editor/${meme.id}
    newALinkMeme.setAttribute("href", `/editor/${meme.id}`);

    // remplissage h3 avec titre
    
    newALinkMeme.querySelector("h3").innerHTML = meme.titre;

    // manipulation noeud image & manipulation viewbox SVG
    const svg = newALinkMeme.querySelector("svg");
    const text = svg.querySelector("text");
    let imageTag = svg.querySelector("image");
    if (imageTag) {
      imageTag.remove();
    }
    if (img) {
      imageTag = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "image",
      );
      imageTag.setAttribute("href", img.url);
      svg.insertBefore(imageTag, text);
      svg.setAttribute(
        "viewBox",
        `${-meme.frameSizeX} ${-meme.frameSizeY} ${img.w + 2 * meme.frameSizeX} ${img.h + 2 * meme.frameSizeY}`,
      );
    } else {
      console.log("selection");
      svg.setAttribute("viewBox", `0 0 1000 1000`);
    }
    // manipulation noeud text
  text.innerHTML = meme.text;
  text.style.fontWeight = meme.fontWeight;
  text.style.fontSize = meme.fontSize;
  text.setAttribute("x", meme.x);
  text.setAttribute("y", meme.y);
  text.setAttribute("fill", meme.color);
  text.setAttribute("text-decoration", meme.underline ? "underline" : "none");
  text.setAttribute("font-style", meme.italic ? "italic" : "normal");
    //apendChild dans #thumbnail du lien cloné et manipulé
   document.querySelector('#thumbnail').appendChild(newALinkMeme);
  });
}
