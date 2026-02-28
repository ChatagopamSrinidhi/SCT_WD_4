function addTask() {
    let taskText = document.getElementById("taskInput").value;
    let taskDate = document.getElementById("taskDate").value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span onclick="toggleComplete(this)">
            ${taskText} <br>
            <small>${taskDate}</small>
        </span>
        <button onclick="editTask(this)">Edit</button>
        <button onclick="deleteTask(this)">Delete</button>
    `;

    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";
    document.getElementById("taskDate").value = "";
}

function toggleComplete(element) {
    element.classList.toggle("completed");
}

function deleteTask(button) {
    button.parentElement.remove();
}

function editTask(button) {
    let li = button.parentElement;
    let span = li.querySelector("span");

    let newTask = prompt("Edit task:", span.innerText);
    if (newTask !== null) {
        span.innerHTML = newTask;
    }
}