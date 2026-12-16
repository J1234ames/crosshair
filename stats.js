const easyWins = document.getElementById("easy-wins");
const normalWins = document.getElementById("normal-wins");
const difficultWins = document.getElementById("difficult-wins");
const losses = document.getElementById("losses");
const enemyKills = document.getElementById("enemy-kills");
const friendlyKills = document.getElementById("friendly-kills");
const shots = document.getElementById("shots");
const accuracy = document.getElementById("accuracy");
const playTime = document.getElementById("play-time");
let playTimeDisp = "";

displayStats();

function displayStats() {
  playTimeDisp = "";
  easyWins.innerHTML = "Easy wins: " + localStorage.getItem("easyWins");
  normalWins.innerHTML = "Normal wins: " + localStorage.getItem("normalWins");
  difficultWins.innerHTML = "Difficult wins: " + localStorage.getItem("difficultWins");
  losses.innerHTML = "Losses: " + localStorage.getItem("losses");
  enemyKills.innerHTML = "Enemy kills: " + localStorage.getItem("enemyKills");
  friendlyKills.innerHTML = "Friendly kills: " + localStorage.getItem("friendlyKills");
  shots.innerHTML = "Shots fired: " + localStorage.getItem("shots");
  if (parseInt(localStorage.getItem("shots")) == 0) {
    accuracy.innerHTML = "Accuracy: 0%";
  } else {
    accuracy.innerHTML = "Accuracy: " + (100 * parseInt(localStorage.getItem("enemyKills")) / parseInt(localStorage.getItem("shots"))).toFixed(2) + "%";
  };
  if (parseInt(localStorage.getItem("playTime")) >= 60000) {
    playTimeDisp += Math.floor(parseInt(localStorage.getItem("playTime")) / 60000) + "m ";
  };
  playTimeDisp += Math.floor(parseInt(localStorage.getItem("playTime") % 60000) / 1000) + "s";
  playTime.innerHTML = "Play time: " + playTimeDisp;
};
function resetStats() {
  localStorage.setItem("easyWins", 0);
  localStorage.setItem("normalWins", 0);
  localStorage.setItem("difficultWins", 0);
  localStorage.setItem("losses", 0);
  localStorage.setItem("enemyKills", 0);
  localStorage.setItem("friendlyKills", 0);
  localStorage.setItem("shots", 0);
  localStorage.setItem("playTime", 0);
  displayStats();
};
