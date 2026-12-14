const easyWins = document.getElementById("easy-wins");
const normalWins = document.getElementById("normal-wins");
const difficultWins = document.getElementById("difficult-wins");
const losses = document.getElementById("losses");
const enemyKills = document.getElementById("enemy-kills");
const friendlyKills = document.getElementById("friendly-kills");
const shots = document.getElementById("shots");
const accuracy = document.getElementById("accuracy");
const playTime = document.getElementById("play-time");

displayStats();

function displayStats() {
  easyWins.innerHTML = "Easy wins: " + localStorage.getItem("easyWins");
  normalWins.innerHTML = "Normal wins: " + localStorage.getItem("normalWins");
  difficultWins.innerHTML = "Difficult wins: " + localStorage.getItem("difficultWins");
  losses.innerHTML = "Losses: " + localStorage.getItem("losses");
  enemyKills.innerHTML = "Enemy kills: " + localStorage.getItem("enemyKills");
  friendlyKills.innerHTML = "Friendly kills: " + localStorage.getItem("friendlyKills");
  shots.innerHTML = "Shots fired: " + localStorage.getItem("shots");
  accuracy.innerHTML = "Accuracy: " + (100 * parseInt(localStorage.getItem("enemyKills")) / parseInt(localStorage.getItem("shots"))).toFixed(2) + "%";
  playTime.innerHTML = "Play time: " + localStorage.getItem("playTime");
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
