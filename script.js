const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "active")
            return !task.completed;

        if (currentFilter === "completed")
            return task.completed;

        return true;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">

                <button class="complete-btn"
                    data-id="${task.id}">
                    ✔
                </button>

                <button class="edit-btn"
                    data-id="${task.id}">
                    Edit
                </button>

                <button class="delete-btn"
                    data-id="${task.id}">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);
    });
}
addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") return;

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
});
taskList.addEventListener("click", (e) => {

    if (e.target.classList.contains("delete-btn")) {

        const id = Number(e.target.dataset.id);

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();
        renderTasks();
    }
});
if (e.target.classList.contains("complete-btn")) {

    const id = Number(e.target.dataset.id);

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    renderTasks();
}
if (e.target.classList.contains("edit-btn")) {

    const id = Number(e.target.dataset.id);

    const task = tasks.find(task => task.id === id);

    let updatedText = prompt(
        "Edit Task",
        task.text
    );

    if (updatedText !== null &&
        updatedText.trim() !== "") {

        task.text = updatedText.trim();

        saveTasks();
        renderTasks();
    }
}
filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        filterBtns.forEach(b =>
            b.classList.remove("active")
        );

        btn.classList.add("active");

        currentFilter = btn.dataset.filter;

        renderTasks();
    });
});
renderTasks();