let btn = document.querySelectorAll(".change");

btn.forEach(function (val) {
  val.addEventListener("click", () => {
    let white = document.querySelector("h1");
    white.style.color = "white";
  });
});

function Blue() {
  document.body.style.backgroundColor = "blue";
  let blue = document.querySelector("span");
  blue.textContent = "Color Blue";
  blue.style.color = "#4382DF";
}

function Red() {
  document.body.style.backgroundColor = "red";
  let red = document.querySelector("span");
  red.textContent = "Color Red";
  red.style.color = "#e90808";
}

function Green() {
  document.body.style.backgroundColor = "green";
  let green = document.querySelector("span");
  green.textContent = "Color Green";
  green.style.color = "#39582c";
}

function Orange() {
  document.body.style.backgroundColor = "orange";
  let Orange = document.querySelector("span");
  Orange.textContent = "Color Orange";
  Orange.style.color = "#FFBF00";
}

function White() {
  document.body.style.backgroundColor = "white";
  let white = document.querySelector("span");
  white.textContent = " ";
  white.style.color = "#e7e7e2";
  let black = document.querySelector("h1");
  black.style.color = "black";
}
