const modeButton = document.getElementById("mode");
const modeColors = ["8,166,21","168,171,7","171,12,7","150,150,150"];
const modeText = ["Easy","Normal","Difficult","Practice"];
let mode = 0;

localStorage.setItem("mode", modeText[mode]);

document.addEventListener("mousemove",parallax);

function parallax(event) {
  const parallaxItems = document.getElementsByClassName("parallax");
  for (let i = 0; i < parallaxItems.length; i++) {
    const x = event.clientX / 90;
    const y = event.clientY / 90;
    parallaxItems[i].style.translate = x + "px " + y + "px";
  };
};
function toggleMode() {
  mode++;
  mode = mode % 4;
  modeButton.style.background = "linear-gradient(to right,rgba(" + modeColors[mode] + ",1),rgba(" + modeColors[mode] + ",0))";
  modeButton.innerHTML = modeText[mode];
  localStorage.setItem("mode", modeText[mode]);
};
