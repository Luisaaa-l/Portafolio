// JavaScript Document

const imagenes = [
  "media/empaque natura.png", "media/hipster latass.png", "media/ilustraciones.png", "media/watercolor painting.png"
];

let index = 0;
const img = document.getElementById("imagenCarrusel");

document.querySelector(".next").addEventListener("click", () => {
  index = (index + 1) % imagenes.length;
  img.src = imagenes[index];
});

document.querySelector(".prev").addEventListener("click", () => {
  index = (index - 1 + imagenes.length) % imagenes.length;
  img.src = imagenes[index];
});