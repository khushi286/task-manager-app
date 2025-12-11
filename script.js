let mode = "register";
function toggleAuth() {
    mode = mode === "register" ? "login" : "register";
    document.getElementById("authTitle").innerText = mode === "register" ? "Register" : "Login";
    document.getElementById("toggleText").innerText =
        mode === "register" ? "Already have an account? Login" : "Don't have an account? Register";

    document.getElementById("name").style.display = mode === "register" ? "block" : "none";
}

function handleAuth() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;

    if (mode === "register") {
        if (!name || !email || !pass) return alert("Fill all fields");

        localStorage.setItem("user", JSON.stringify({ name, email, pass }));
        alert("Registration successful! Please log in.");

        toggleAuth();
    } 
    else { 
        let user = JSON.parse(localStorage.getItem("user"));
        if (!user) return alert("No account registered! Please register first.");

        if (email === user.email && pass === user.pass) {
            document.getElementById("authBox").classList.add("hidden");
            document.getElementById("taskPage").classList.remove("hidden");
            loadTasks();
        } else {
            alert("Incorrect email or password.");
        }
    }
}
function logout() {
    localStorage.removeItem("user"); 
    location.reload(); 
}
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

function loadTasks() {
    let pendingList = document.getElementById("pendingList");
    let completedList = document.getElementById("completedList");

    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    tasks.forEach((task, i) => {
        let div = document.createElement("div");
        div.className = "task";

        div.innerHTML = `
            <b>#${i + 1}</b> - ${task.title}<br>${task.desc}<br>
            <button onclick="editTask(${i})">Edit</button>
            <button onclick="deleteTask(${i})">Delete</button>
            ${task.status === "pending" ? `<button onclick="completeTask(${i})">Complete</button>` : ""}
        `;
        if (task.status === "pending") pendingList.appendChild(div);
        else completedList.appendChild(div);
    });
}
function openTaskForm() {
    document.getElementById("taskForm").classList.remove("hidden");
}

function closeTaskForm() {
    document.getElementById("taskForm").classList.add("hidden");
    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDesc").value = "";
}

function saveTask() {
    let title = document.getElementById("taskTitle").value;
    let desc = document.getElementById("taskDesc").value;

    if (!title || !desc) return alert("Enter all details");
    tasks.push({ title, desc, status: "pending" });
    localStorage.setItem("tasks", JSON.stringify(tasks));

    closeTaskForm();
    loadTasks();
}
function editTask(i) {
    let newTitle = prompt("New title:", tasks[i].title);
    let newDesc = prompt("New description:", tasks[i].desc);

    if (newTitle !== null && newDesc !== null) {
        tasks[i].title = newTitle;
        tasks[i].desc = newDesc;
        localStorage.setItem("tasks", JSON.stringify(tasks));
        loadTasks();
    }
}
function deleteTask(i) {
    if (confirm("Are you sure you want to delete this task?")) {
        tasks.splice(i, 1);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        loadTasks();
    }
}
function completeTask(i) {
    tasks[i].status = "completed";
    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks(); 
}
function checkUserStatus() {
    let user = localStorage.getItem("user");

    if (user) {
        document.getElementById("authBox").classList.add("hidden");
        document.getElementById("taskPage").classList.remove("hidden");
        loadTasks(); 
    }
}
checkUserStatus();