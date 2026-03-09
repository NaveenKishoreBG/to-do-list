// Get elements
let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

// Update Counter
function updateCounter() {
    let totalTasks = document.querySelectorAll("#taskList li").length;
    let completedTasks = document.querySelectorAll("#taskList li.completed").length;

    let counter = document.getElementById("counter");
    counter.textContent = "Total: " + totalTasks + " | Completed: " + completedTasks;
}

// Add task when button is clicked
addBtn.addEventListener("click", function () {

    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    // Create list item
    let li = document.createElement("li");
    li.textContent = taskText;

    // Mark complete when clicking task
    li.addEventListener("click", function () {
        li.classList.toggle("completed");
        updateCounter();
    });

    // Create delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";

    deleteBtn.onclick = function (event) {
        event.stopPropagation(); // prevents complete toggle
        li.remove();
        updateCounter();
    };

    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    input.value = "";

    updateCounter();
});

// Add task when Enter key is pressed
input.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addBtn.click();
    }
});