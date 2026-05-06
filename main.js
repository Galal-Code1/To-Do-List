// Data Of Task
let data = {
  tasks: [],
};

// colors
const checkboxColor = "#DC9B9B";
const completed = document.getElementById("completed");
const process = document.getElementById("process");
// Input
const input = document.getElementById("input");
// Content Of Tasks (To Shw Tasks In Page)
const contentTask = document.getElementById("showTask");
let checkbox = document.querySelectorAll(".checkbox");

loadData();

// To Reload Data When The Window Open (Onice)
function loadData() {
  contentTask.innerHTML = "";
  checkbox = document.querySelectorAll(".checkbox");
  // Get The Data From Local Storage
  data.tasks = JSON.parse(localStorage.getItem("data")) || [];
  // Show The Task In Page
  data.tasks.map((ele, index) => {
    // Create Row Content
    let row = document.createElement("div");
    // Set Class task To Row
    row.setAttribute("class", "task");
    // Put Id To Row
    row.setAttribute("key", ele.id.toString());
    // Create Checkbox
    let checkbox = document.createElement("div");
    // Set The Attributs To Checkbox
    checkbox.setAttribute("stats", "");
    // Set Class task To Checkbox
    checkbox.setAttribute("class", "checkbox");
    // Create Text
    let text = document.createElement("h1");
    // Set Class task To text
    text.setAttribute("class", "text");
    // Put The Task In H1
    text.innerText = ele.task;
    // Create Remove Button
    let removeButton = document.createElement("div");
    // Set Class task To remove
    removeButton.setAttribute("class", "remove");
    // Create Section
    let section = document.createElement("section");
    // Put The Remove Button In Section
    section.appendChild(removeButton);

    // Put The All Element In Task Content
    row.appendChild(checkbox);
    row.appendChild(text);
    row.appendChild(section);

    contentTask.appendChild(row);
  });
  checkoutColor()
  count();

}

// To Save Data
function saveData() {
  window.localStorage.setItem("data", JSON.stringify(data.tasks));
}

function count() {
  let countUp = 0;
  let countDown = 0;
  data.tasks.map((ele) => {
    if (ele.stats === false) {
      ++countUp;
    } else {
      ++countDown;
    }
  });

  process.innerHTML = countUp;
  completed.innerHTML = countDown;
}
// To Add A New Task
function addTask() {
  checkbox = document.querySelectorAll(".checkbox");
  if (input.value != 0) {
    data.tasks.push({
      task: input.value,
      id: Math.random([0, 4]),
      stats: false,
    });
    let row = document.createElement("div");
    // Set Class task To Row
    row.setAttribute("class", "task");
    // Create Checkbox
    let checkbox = document.createElement("div");
    // Set The Attributs To Checkbox
    checkbox.setAttribute("stats", "");
    // Set Class task To Checkbox
    checkbox.setAttribute("class", "checkbox");
    // Create Text
    let text = document.createElement("h1");
    // Set Class task To text
    text.setAttribute("class", "text");
    // Put The Task In H1
    text.innerText = input.value;
    // Create Remove Button
    let removeButton = document.createElement("div");
    // Set Class task To remove
    removeButton.setAttribute("class", "remove");
    // Create Section
    let section = document.createElement("section");
    // Put The Remove Button In Section
    section.appendChild(removeButton);
    // Put Key To Row
    row.setAttribute("key", Math.random().toString());

    // Put The All Element In Task Content
    row.appendChild(checkbox);
    row.appendChild(text);
    row.appendChild(section);

    contentTask.appendChild(row);
    count();
    saveData();
  }
  // Count The Number Of Process Tasks
  input.value = ""
}

// checkout
document.addEventListener("click", (e) => {
  // Check If The Target Is The Checkout
  loadData();
  if (e.target.classList[0] === "checkbox") {
    // Reload The New Data From Local Storege
    // The Key Of Task By Checkout Button
    let key = +e.target.parentElement.attributes.key.value;
    // Loop All The Task In Object (Tasks)
    data.tasks.map((ele,index) => {
      if (ele.id === key) {
        if (ele.stats === false) {
          ele.stats = true;
          contentTask.childNodes[index].childNodes[0].style.background = "green";
          contentTask.childNodes[index].childNodes[0].nextSibling.style.textDecoration = "line-through"
        } else {
          contentTask.childNodes[index].childNodes[0].style.background = "#DC9B9B";
          contentTask.childNodes[index].childNodes[0].nextSibling.style.textDecoration = "none"
          ele.stats = false;
        }
      }
    });
    saveData();
    count()
  }
});

function checkoutColor() {
  data.tasks.map((ele, index) => {

    if (ele.stats === false){
      contentTask.childNodes[index].childNodes[0].style.background = "#DC9B9B"
      contentTask.childNodes[index].childNodes[0].nextSibling.style.textDecoration = "none";
      
    }else{
      
      contentTask.childNodes[index].childNodes[0].nextSibling.style.textDecoration = "line-through"
      contentTask.childNodes[index].childNodes[0].style.background ="green";
    
  }});
}

// Remove Task 

document.addEventListener("click",(e)=>{
  if (e.target.classList[0] === "remove"){
    loadData()
    let key = +e.target.parentElement.parentElement.attributes.key.value;
    data.tasks.map((ele,index)=>{
      if (ele.id === key){
        data.tasks.splice(index,1);
        saveData()
        loadData()
      }
    })
    

  }
})