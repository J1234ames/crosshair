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
  easyWins.innerHTML = localStorage.getItem("easyWins");
  normalWins.innerHTML = localStorage.getItem("normalWins");
  difficultWins.innerHTML = localStorage.getItem("difficultWins");
  losses.innerHTML = localStorage.getItem("losses");
  enemyKills.innerHTML = localStorage.getItem("enemyKills");
  friendlyKills.innerHTML = localStorage.getItem("friendlyKills");
  shots.innerHTML = localStorage.getItem("shots");
  accuracy.innerHTML = 100 * parseInt(localStorage.getItem("enemyKills")) / parseInt(localStorage.getItem("shots")) + "%";
  playTime.innerHTML = localStorage.getItem("playTime");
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
