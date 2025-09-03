//  variables to elements
let inputEle = document.querySelector("input");
let addBtn = document.querySelector("button");
let tasklist = document.querySelector(".tasks");

// add button event listener
addBtn.addEventListener("click", addTask);

// function to add task to the list
function addTask() {
  if (inputEle.value.trim() == "") {
    alert("Please enter a task");
  } else {
    let li = document.createElement("li");
    let span = document.createElement("span");
    let img = document.createElement("img");
    img.setAttribute("src", "images/circle-png-25315.png");
    span.appendChild(img);
    li.appendChild(span);
    // li.innerHTML=inputEle.value ;
     let textspan=document.createElement("span");
     textspan.innerText=inputEle.value;
     textspan.setAttribute("class","task-text");
    li.appendChild(textspan);
    let i = document.createElement("i");
    i.setAttribute("class", "fa-solid fa-xmark");
    li.appendChild(i);
    inputEle.value = "";
    tasklist.appendChild(li);
  }
  setTasksToLocalStorage();
}

// delete task and check task
tasklist.addEventListener("click", function (e) {
  if (e.target.tagName === "I") {
    e.target.parentElement.remove();
  }
  if (e.target.closest("li") !== null) {
    let text = e.target.closest("li").querySelector("span").nextSibling;
    let img = e.target.closest("li").querySelector("img");
    if (img.getAttribute("src") === "images/circle-png-25315.png") {
      img.setAttribute("src", "images/Eo_circle_green_checkmark.svg");
      text.style.textDecoration = "line-through";
    } else {
      img.setAttribute("src", "images/circle-png-25315.png");
      text.style.textDecoration = "none";
    }
  }
  setTasksToLocalStorage();
});


inputEle.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addTask();
  }});


function setTasksToLocalStorage(){
      localStorage.setItem("tasks",tasklist.innerHTML);
}
function getTasksFromLocalStorage(){
     tasklist.innerHTML=localStorage.getItem("tasks");
    }

getTasksFromLocalStorage();