const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("list");
const addBtn = document.getElementById("AddBtn");
const clearAllBtn = document.getElementById("clearAllBtn")

window.addEventListener("DOMContentLoaded", loadTasks);

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => {
        createTaskElement(task.text, task.completed);
    });
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll(".list li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const taskText = taskInput.value.trim();
    if(taskText === ""){
        alert("Please enter a task !");
        return;
    }
    createTaskElement(taskText, false);
    saveTasks();
    taskInput.value = "";
}

function createTaskElement(taskText, isCompleted) {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = taskText;
    if(isCompleted){
        li.classList.add("Completed");
    }
    span.addEventListener("click", () => {
        li.classList.toggle("completed");
        saveTasks();
    });
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("deleteBtn");
    deleteBtn.addEventListener("click", () => {
        li.remove();
        saveTasks();
    });
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

function clearAllTasks() {
    const confirmClear = confirm("Are you sure you want to clear all tasks ?");
    if(confirmClear){
        taskList.innerHTML = "";
        localStorage.removeItem("tasks");
    }
}

// Event Listener
addBtn.addEventListener("click", addTask);
clearAllBtn.addEventListener("click", clearAllTasks);

taskInput.addEventListener("keypress", (e) => {
    if(e.key === "Enter"){
        addTask();
    }
});