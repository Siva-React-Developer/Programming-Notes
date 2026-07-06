//dom
function changeContent() {
  document.getElementById("title").innerHTML = "React Native Course";
}

function changeColor() {
  document.getElementById("title").style.color = "red";
  document.getElementById("title").style.backgroundColor = "yellow";
  document.getElementById("title").style.fontSize = "50px";
  document.getElementById("title").style.fontFamily = "Arial";
  document.getElementById("title").style.textAlign = "center";
  document.getElementById("title").style.padding = "20px";
  document.getElementById("title").style.border = "2px solid black";
  document.getElementById("title").style.borderRadius = "10px";
  document.getElementById("title").style.boxShadow = "5px 5px 10px gray";
  document.getElementById("title").style.transition = "all 0.5s ease-in-out";
}

function showInput() {
  let value = document.getElementById("input").value;
  alert("Hello " + value);
}

function createParagraph() {
  let para = document.createElement("p");
  para.innerHTML = "This is a paragraph created by JS.";
  document.body.appendChild(para);
}
