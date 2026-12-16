const offsetX = window.innerWidth / 2;
const offsetY = window.innerHeight / 2;
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const grad = ctx.createRadialGradient(offsetX, offsetY, 50, offsetX, offsetY, 250);
const allowedKeys = ["z", "ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"];
const platforms = document.getElementById("platforms");
const crosshair = document.getElementById("crosshair");
const blackFig = document.getElementById("black-fig");
const redFig = document.getElementById("red-fig");
const blueFig = document.getElementById("blue-fig");
const lossText = document.getElementById("loss-text");
const winText = document.getElementById("win-text");
const blueKill = document.getElementById("blue-kill");
const blackKill = document.getElementById("black-kill");
const failedProtect = document.getElementById("failed-protect");
const enemyDisp = document.getElementById("enemy-disp");
const enemyProgress = document.getElementById("enemy-progress");
const enemyProgressValue = document.getElementById("enemy-progress-value");
const friendlyDisp = document.getElementById("friendly-disp");
const friendlyProgress = document.getElementById("friendly-progress");
const friendlyProgressValue = document.getElementById("friendly-progress-value");
const info = [blackFig, redFig, blueFig, 15, 7.5, 50];
const mode = localStorage.getItem("mode");
let activeKeys = [];
let x = -375;
let y = -155;
let z = 1;
let xVel = 0;
let yVel = 0;
let zVel = 0;
let firing = 0;
let fireStage = 1;
let storeX = 0;
let storeY = 0;
let figX = [];
let tier = [];
let type = [];
let trend = [];
let speed = [];
let hit = 0;
let blackN = 60;
let redN;
let kill = 0;
let indicate = [0, 0, 0];
let indicateCount = [0, 0, 0];
let redCount = 0;
let blackCount = 0;
let end = 0;
let endState;
let endCount = 0;
let shots = 0;
let endTime;
let d = new Date();
const beginTime = d.getTime();

if (mode == "Easy") {
	redN = 6;
} else if (mode == "Normal" || mode == "Practice") {
	redN = 12;
} else if (mode == "Difficult") {
	redN = 24;
};

initFigs();

grad.addColorStop(0, "rgba(150, 150, 150, 0)");
grad.addColorStop(1, "rgba(150, 150, 150, 0.75)");

const run = setInterval(render, 1);

ctx.canvas.width  = window.innerWidth;
ctx.canvas.height = window.innerHeight;

renderStationary();
renderDynamic();

document.addEventListener("keydown", addKey);
document.addEventListener("keyup", removeKey);

function render() {
    clearCanvas();
	if (end == 1) {
		endCount++;
		if (endCount == 1) {
			z = 1;
            x = 0;
    		y = 0;
    		enemyDisp.style.display = "none";
        	enemyProgress.style.display = "none";
        	enemyProgressValue.style.display = "none";
        	friendlyDisp.style.display = "none";
        	friendlyProgress.style.display = "none";
        	friendlyProgressValue.style.display = "none";
			updateStats();
		};
        
    	updateScreenPos();
    	renderStationary();
        renderText();
    } else {
    	enemyDisp.innerHTML = "Enemy Kills: " + redCount + "/" + redN;
    	enemyProgressValue.style.width = (100 * redCount / redN) + "%";
    	friendlyDisp.innerHTML = "Friendly Kills: " + blackCount + "/5";
    	friendlyProgressValue.style.width = (100 * blackCount / 5) + "%";
		updateScreenPos();
    	if (firing == 1) {
    		fireStage += 0.5;
        	if (hit == 0) {
        		ctx.beginPath();
				ctx.arc(offsetX + (x - storeX) * z, offsetY + (y - storeY) * z, 25 / fireStage, 0, 2 * Math.PI);
				ctx.fillStyle = "black";
				ctx.fill(); 
        	}
        	yVel -= 1 / 98;
        	kill = 0;
        	if (fireStage == 15) {
        		kill = 1;
        	} else if (fireStage == 50) {
        		fireStage = 1;
            	firing = 0;
        	};
    	};
		renderStationary();
		renderDynamic();
    	ctx.globalCompositeOperation = "source-over";
    	ctx.strokeStyle = "rgb(170, 170, 170)";
    	ctx.lineWidth = 4;
    	for (let i = 0; i < 3; i++) {
       		ctx.beginPath();
			ctx.arc(offsetX + 375, offsetY + (i - 1) * 100, 40, 0, 2 * Math.PI);
        	if (indicate[i] == 1) {
            	indicateCount[i] = (indicateCount[i] + 1) % 20;
        		if (indicateCount[i] < 10) {
					ctx.fillStyle = "rgb(100, 139, 350)";
        		} else {
        			ctx.fillStyle = "rgb(0, 39, 250)";
            	};
        	} else {
				ctx.fillStyle = "rgb(0, 39, 250)";
            	indicateCount[i] = 0;
        	};
			ctx.fill(); 
        	ctx.stroke();
		};
	};
};

function updateScreenPos() {
	xVel *= 0.97;
    yVel *= 0.97;
    zVel *= 0.97;
    x += xVel;
    y += yVel;
    z += zVel;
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
    };
};

function addKey(event) {
	if (event.key == " " && firing == 0) {
		shots++;
    	firing = 1;
        storeX = x;
        storeY = y;
        yVel = 1;
        hit = 0;
    } else if (allowedKeys.includes(event.key) && !activeKeys.includes(event.key)) {
        activeKeys.push(event.key);
    };
};

function removeKey(event) {
	if (activeKeys.includes(event.key)) {
		activeKeys.splice(activeKeys.indexOf(event.key), 1);
    };
};

function renderDynamic() {
	ctx.globalCompositeOperation = "destination-over";
    
    indicate = [0, 0, 0];
    for (let i = figX.length - 1; i >= 0; i--) {
    	if (kill == 1) {
           	if (Math.abs(figX[i] + storeX) < 5 && Math.abs((tier[i] * 79 - 12.5) + storeY) < 7) {
            	if (type[i] == 2) {
       				end = 1;
            		endState = ["loss", blueKill, 25];
                } else {
                	if (type[i] == 0)
                    	blackCount++;
                    else {
                    	redCount++;
                    };
					figX.splice(i, 1);
                	tier.splice(i, 1);
                	type.splice(i, 1);
                	trend.splice(i, 1);
                	speed.splice(i, 1);
                	hit = 1;
                };
			} else if (Math.abs(figX[i] + storeX) < 30 && Math.abs((tier[i] * 79 - 12.5) + storeY) < 10 && !(type[i] == 2)) {
                speed[i] = 2;
                trend[i] = Math.sign(figX[i] + storeX);
            };
        };
        ctx.drawImage(info[type[i]], (x + figX[i]) * z + offsetX, (y + tier[i] * 79 - 12.5) * z + offsetY, 5 * z, 12.5 * z);
        speed[i] += 0.1 * (((0.5 + Math.random()) / info[type[i] + 3]) - speed[i]);
        figX[i] += trend[i] * speed[i];
        if ((Math.floor(Math.random() * 1000) == 0) || ((figX[i] < 5 && trend[i] == -1) || (figX[i] > 740 && trend[i] == 1))) {
        	trend[i] *= -1;
        };
		if (type[i] == 1) {
        	if (Math.abs(figX[i] - figX[tier[i] + figX.length - 3]) < 4) {
       			end = 1;
            	endState = ["loss", failedProtect, 15];
			} else if (Math.abs(figX[i] - figX[tier[i] + figX.length - 3]) < 25) {
				speed[i] = 2;
        	} else if (Math.abs(figX[i] - figX[tier[i] + figX.length - 3]) < 100) {
                indicate[tier[i]] = 1;
        	};
    	};
    };
	if (redCount == redN) {
  		end = 1;
		endState = "win";
 	} else if (blackCount == 5) {
  		end = 1;
		endState = ["loss", blackKill, 15];
	};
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
    
    ctx.drawImage(crosshair, offsetX - 300, offsetY-300, 600, 600);

	ctx.beginPath();
	ctx.arc(offsetX,offsetY, 300, 0, 2 * Math.PI);
	ctx.fillStyle = grad;
	ctx.fill();
};

function clearCanvas() {
	ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
};

function initFigs() {
	for (let i = 0; i < blackN; i++) {
    	type.push(0);
    	figX.push(Math.random() * 740 + 5);
        tier.push(i % 3);
        trend.push(Math.round(Math.random()) * 2 - 1);
        speed.push(1 / 10);
    };
    for (let i = 0; i < redN; i++) {
    	type.push(1);
    	figX.push(Math.round(Math.random()) * 710 + 20 + Math.random() * 10 - 10);
        tier.push(i % 3);
        trend.push(Math.round(Math.random()) * 2 - 1);
        speed.push(1 / 5);
    };
    for (let i = 0; i < 3; i++) {
    	type.push(2);
    	figX.push(Math.random() * 20 + 365);
        tier.push(i % 3);
        trend.push(Math.round(Math.random()) * 2 - 1);
        speed.push(1 / 50);
    };
};  

function renderText() {
	ctx.globalCompositeOperation = "destination-over";
    
    if (endState == "win") {
    	ctx.drawImage(winText, (x - 200) * z + offsetX, (y - 26.5) * z + offsetY, 400 * z, 53 * z);
    } else {
        ctx.drawImage(lossText, (x - 250) * z + offsetX, (y - 72) * z + offsetY, 500 * z, 67 * z);
        ctx.drawImage(endState[1], (x - 250) * z + offsetX, (y + 5) * z + offsetY, 500 * z, endState[2] * z);
    }
};

function updateStats() {
	if (!(mode == "Practice")) {
		d = new Date();
		endTime = d.getTime();
		const playTime = parseInt(localStorage.getItem("playTime"));
		if (playTime == undefined) {
			localStorage.setItem("playTime", 0)
			playTime = 0;
		};
		const enemyKills = parseInt(localStorage.getItem("enemyKills"));
		if (enemyKills == undefined) {
			localStorage.setItem("enemyKills", 0)
			enemyKills = 0;
		};
		const friendlyKills = parseInt(localStorage.getItem("friendlyKills"));
		if (friendlyKills == undefined) {
			localStorage.setItem("friendlyKills", 0)
			friendlyKills = 0;
		};
		const totalShots = parseInt(localStorage.getItem("shots"));
		if (totalShots == undefined) {
			localStorage.setItem("shots", 0)
			totalShots = 0;
		};
		if (endState == "win") {
			if (mode == "Easy") {
				const easyWins = parseInt(localStorage.getItem("easyWins"));
				if (easyWins == undefined) {
					localStorage.setItem("easyWins", 0)
					easyWins = 0;
				};
				localStorage.setItem("easyWins", easyWins + 1);
			} else if (mode == "Normal") {
				const normalWins = parseInt(localStorage.getItem("normalWins"));
				if (normalWins == undefined) {
					localStorage.setItem("normalWins", 0)
					normalWins = 0;
				};
				localStorage.setItem("normalWins", normalWins + 1);
			} else if (mode == "Difficult") {
				const difficultWins = parseInt(localStorage.getItem("difficultWins"));
			if (difficultWins == undefined) {
				localStorage.setItem("difficultWins", 0)
				difficultWins = 0;
			};
			localStorage.setItem("difficultWins", difficultWins + 1);
		};
		} else {
		const losses = parseInt(localStorage.getItem("losses"));
		if (losses == undefined) {
			localStorage.setItem("losses", 0)
			losses = 0;
		};
		localStorage.setItem("losses", losses + 1);
		};
		localStorage.setItem("enemyKills", enemyKills + redCount);
		localStorage.setItem("friendlyKills", friendlyKills + blackCount);
		localStorage.setItem("shots", totalShots + shots);
		localStorage.setItem("playTime", playTime + endTime - beginTime);
	};
};

function exit() {
	updateStats();
	location.href = "index.html";
};
