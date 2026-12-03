
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function addTask() {
    let input = document.getElementById("taskInput");
    let value = input.value.trim();

    if (value === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: value,
        completed: false
    });

    input.value = "";
    save();
    showTasks();
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let filtered = tasks.filter(task => {
        if (filter === "pending") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    filtered.forEach(task => {
        let li = document.createElement("li");
        li.className = "task";

        if (task.completed) li.classList.add("done");

        let check = document.createElement("input");
        check.type = "checkbox";
        check.checked = task.completed;

        check.onchange = () => {
            task.completed = check.checked;
            save();
            showTasks();
        };

        let name = document.createElement("span");
        name.textContent = task.name;

        let del = document.createElement("button");
        del.textContent = "✕";
        del.className = "delete";

        del.onclick = () => {
            tasks = tasks.filter(t => t.id !== task.id);
            save();
            showTasks();
        };

        li.append(check, name, del);
        list.appendChild(li);
    });

    let total = tasks.length;
    let done = tasks.filter(t => t.completed).length;
    let percent = total ? Math.round(done / total * 100) : 0;

    document.getElementById("fill").style.width = percent + "%";
    document.getElementById("progress").textContent =
        percent + "% Completed";
}

function filterTasks(value) {
    filter = value;

    document.querySelectorAll(".filters button").forEach(btn => {
        btn.classList.toggle(
            "active",
            btn.textContent.toLowerCase() === value
        );
    });

    showTasks();
}

showTasks();
