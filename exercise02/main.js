
let taskForm = document.getElementById("taskForm");
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");
let submitBtn = document.getElementById("submitBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let editingId = null;

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task) {
        let li = document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        let span = document.createElement("span");
        span.textContent = task.name;
        span.className = "task-name";

        if (task.completed) {
            span.classList.add("completed");
        }

        let editBtn = document.createElement("button");
        editBtn.textContent = "Sửa";
        editBtn.className = "edit-btn";

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Xóa";
        deleteBtn.className = "delete-btn";

        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        editBtn.addEventListener("click", function() {
            taskInput.value = task.name;
            editingId = task.id;
            submitBtn.textContent = "Cập nhật";
        });

        deleteBtn.addEventListener("click", function() {
            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            renderTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Vui lòng nhập công việc!");
        return;
    }

    if (editingId !== null) {
        let task = tasks.find(function(item) {
            return item.id === editingId;
        });

        if (task) {
            task.name = taskName;
        }

        editingId = null;
        submitBtn.textContent = "Thêm";
    } else {
        let newTask = {
            id: Date.now(),
            name: taskName,
            completed: false
        };

        tasks.push(newTask);
    }

    saveTasks();
    renderTasks();

    taskInput.value = "";
});

renderTasks();
