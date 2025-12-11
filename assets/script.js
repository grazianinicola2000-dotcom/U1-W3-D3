const btn = document.getElementById("addBtn");
const input = document.getElementById("newTaskInput");
const list = document.querySelector("#section2 ul");

btn.onclick = function () {
  const inputText = input.value;
  const newLi = document.createElement("li");
  newLi.innerText = inputText;
  //   newLi.onclick = handleCompleted
  const newBtn = document.createElement("button");
  newBtn.innerText = "X";
  list.appendChild(newLi);
  newLi.appendChild(newBtn);
  input.value = "";
};
