const character = {
    image: "images.jpeg",
    x: 10,
    y: 450
}

let canvas = document.querySelector("canvas");
canvas.width = 800;
canvas.height = 500;

let context = canvas.getContext("2d");

canvas.drawImage(character.image, character.x, character.y, 50, 50);