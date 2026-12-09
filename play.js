const offsetX = window.innerWidth / 2;
const offsetY = window.innerHeight / 2;
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const grad = ctx.createRadialGradient(offsetX, offsetY, 50, offsetX, offsetY, 250);
const allowedKeys = ["z", "ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown", " "];
const platforms = document.getElementById("platforms");
const crosshair = document.getElementById("crosshair");
let activeKeys = [];
let x = -375;
let y = -155;
let z = 1;
let xVel = 0;
let yVel = 0;
let zVel = 0

grad.addColorStop(0, "rgba(150,150,150,0)");
grad.addColorStop(1, "rgba(150,150,150,0.75)");

setInterval(updatePosition, 5);

ctx.canvas.width  = window.innerWidth;
ctx.canvas.height = window.innerHeight;

renderStationary();
renderDynamic();

document.addEventListener("keydown",addKey);
document.addEventListener("keyup",removeKey);

function updatePosition() {
	move();
	xVel *= 0.97;
    yVel *= 0.97;
    zVel *= 0.97;
    x += xVel;
    y += yVel;
    z += zVel;
    clearCanvas();
	renderStationary();
	renderDynamic();
};
function move() {
    if (activeKeys.includes(allowedKeys[0])) {
   		if (activeKeys.includes(allowedKeys[2]) && z < 10) {
    		zVel += 0.00025 * z;
        };
   		if (activeKeys.includes(allowedKeys[4]) && z > 0.5) {
    		zVel -= 0.00025 * z;
   		};
	} else {
		if (activeKeys.includes(allowedKeys[1])) {
    		xVel += 0.03;
        };
   		if (activeKeys.includes(allowedKeys[2])) {
    		yVel += 0.03;
   		};
        if (activeKeys.includes(allowedKeys[3])) {
    		xVel -= 0.03;
   		};
        if (activeKeys.includes(allowedKeys[4])) {
    		yVel -= 0.05;   
        };
    }
};
function addKey(event) {
	if (allowedKeys.includes(event.key) && !activeKeys.includes(event.key)) {
        activeKeys.push(event.key);
    };
};
function removeKey(event) {
	activeKeys.splice(activeKeys.indexOf(event.key), 1);
};
function renderDynamic() {
	ctx.globalCompositeOperation = "destination-over";
    
	ctx.drawImage(platforms, x * z + offsetX, y * z + offsetY, 750 * z, 200 * z);
};
function renderStationary() {
	ctx.globalCompositeOperation = "source-out";

	ctx.beginPath();
	ctx.arc(offsetX, offsetY, 300, 0, 2 * Math.PI);
	ctx.fillStyle = "black";
	ctx.fill();

	ctx.fillStyle = "black";
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

	ctx.globalCompositeOperation = "source-over";
    
    ctx.drawImage(crosshair, offsetX - 300, 12, 600, 600);

	ctx.beginPath();
	ctx.arc(offsetX,offsetY, 300, 0, 2 * Math.PI);
	ctx.fillStyle = grad;
	ctx.fill();
};
function clearCanvas() {
	ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
};
