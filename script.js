// ---------------- NAVIGATION ----------------
function openPage(page) {
    document.body.style.opacity = "0";
    setTimeout(() => {
        window.location.href = page + ".html";
    }, 300);
}


// ---------------- TIMER ----------------
let time = 25 * 60;
let interval;
let running = false;

function startTimer() {
    if (running) return;

    running = true;

    interval = setInterval(() => {
        if (time > 0) {
            time--;
            updateDisplay();
        } else {
            clearInterval(interval);
            running = false;

            alert("🎉 Session Complete!");

            updateStreak(); // 🔥 update streak
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(interval);
    time = 25 * 60;
    running = false;
    updateDisplay();
}

function updateDisplay() {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    let el = document.getElementById("timer");

    if (el) {
        el.innerText =
            minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
    }
}

function setTime() {
    let input = document.getElementById("customTime");

    if (input && input.value > 0) {
        time = input.value * 60;
        updateDisplay();
    }
}


// ---------------- TASKS (SAVE FEATURE) ----------------
function addTask() {
    let input = document.getElementById("taskInput");

    if (!input || input.value === "") return;

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(input.value);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

    input.value = "";
}

function displayTasks() {
    let list = document.getElementById("taskList");

    if (!list) return;

    list.innerHTML = "";

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.textContent = task;

        // optional: click to remove task
        li.onclick = function() {
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            displayTasks();
        };

        list.appendChild(li);
    });
}


// ---------------- STREAK SYSTEM 🔥 ----------------
function updateStreak() {
    let streak = parseInt(localStorage.getItem("streak")) || 0;

    streak++;

    localStorage.setItem("streak", streak);

    alert("🔥 Your streak: " + streak + " sessions!");

    showStreak();
}

function showStreak() {
    let streak = localStorage.getItem("streak") || 0;

    let el = document.getElementById("streak");

    if (el) {
        el.innerText = "🔥 Streak: " + streak;
    }
}


// ---------------- LOAD ON PAGE ----------------
window.onload = function () {
    updateDisplay();
    displayTasks();
    showStreak();
};