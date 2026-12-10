const REST_URL = "http://localhost:5635";
export const emptyMeme = {
  titre: "",
  text: "",
  x: 0,
  y: 17,
  fontWeight: "500",
  fontSize: 30,
  underline: false,
  italic: false,
  imageId: 2,
  color: "#000000",
  frameSizeX: 0,
  frameSizeY: 0,
};

let imagesPromise;
export function getImagesPromise() {
  if (imagesPromise !== undefined) return imagesPromise;
  else {
    imagesPromise = fetch(REST_URL + "/images").then((response) =>
      response.json(),
    );
    return imagesPromise;
  }
}

let memesPromise
export function getMmemesPromise(){
     if(memesPromise) return memesPromise;
     else{
         memesPromise = fetch(REST_URL+'/memes').then(r=>r.json())
          return memesPromise
     }
}

export function getAllPromises(){
     return Promise.all([getImagesPromise(),getMmemesPromise()]).then(arr=>{
          return {memes:arr[1], images:arr[0]}
     })
}