/*=========================================
        STUDYMATE PRO
==========================================*/

/*=========================================
        DARK MODE
==========================================*/

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});


/*=========================================
    STUDENT REGISTRATION
==========================================*/

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(e){

    e.preventDefault();

    const studentName =
    document.getElementById("studentName").value.trim();

    const registerNo =
    document.getElementById("registerNo").value.trim();

    const email =
    document.getElementById("email").value.trim();

    const phone =
    document.getElementById("phone").value.trim();

    const department =
    document.getElementById("department").value;

    const year =
    document.getElementById("year").value;

    const password =
    document.getElementById("password").value;

    const confirmPassword =
    document.getElementById("confirmPassword").value;

    const terms =
    document.getElementById("terms").checked;


    if(studentName=="" ||
       registerNo=="" ||
       email=="" ||
       phone=="" ||
       department=="" ||
       year==""){

        alert("Please fill all fields.");

        return;

    }


    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){

        alert("Enter a valid Email Address.");

        return;

    }


    if(phone.length!=10 || isNaN(phone)){

        alert("Phone Number must contain exactly 10 digits.");

        return;

    }


    if(password.length<6){

        alert("Password must contain at least 6 characters.");

        return;

    }


    if(password!==confirmPassword){

        alert("Passwords do not match.");

        return;

    }


    if(!terms){

        alert("Please accept Terms & Conditions.");

        return;

    }


    alert("Registration Successful 🎉");

    registerForm.reset();

});


/*=========================================
        CONTACT FORM
==========================================*/

const contactForm =
document.getElementById("contactForm");

contactForm.addEventListener("submit",function(e){

    e.preventDefault();

    const name =
    document.getElementById("contactName").value.trim();

    const email =
    document.getElementById("contactEmail").value.trim();

    const phone =
    document.getElementById("contactPhone").value.trim();

    const subject =
    document.getElementById("subject").value.trim();

    const message =
    document.getElementById("message").value.trim();


    if(name=="" ||
       email=="" ||
       phone=="" ||
       subject=="" ||
       message==""){

        alert("Please fill all Contact Form fields.");

        return;

    }


    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){

        alert("Invalid Email.");

        return;

    }


    if(phone.length!=10 || isNaN(phone)){

        alert("Enter a valid 10-digit Phone Number.");

        return;

    }


    alert("Message Sent Successfully ✅");

    contactForm.reset();

});
/*=========================================
        STUDY PLANNER
==========================================*/

const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");

const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

const searchTask = document.getElementById("searchTask");

/* Dashboard */
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const productivity = document.getElementById("productivity");

let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

/*==========================
      LOAD TASKS
==========================*/

window.addEventListener("load", () => {

    displayTasks();

});


/*==========================
      ADD TASK
==========================*/

addTaskBtn.addEventListener("click", () => {

    const task = taskInput.value.trim();

    if(task === ""){

        alert("Please enter a task.");

        return;

    }

    const taskObject = {

        text: task,

        priority: priority.value,

        dueDate: dueDate.value,

        completed: false

    };

    tasks.push(taskObject);

    saveTasks();

    displayTasks();

    taskInput.value = "";
    dueDate.value = "";

});


/*==========================
      DISPLAY TASKS
==========================*/

function displayTasks(){

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li = document.createElement("li");

        li.innerHTML = `

        <div>

            <strong>${task.text}</strong><br>

            <small>

            Priority :
            ${task.priority}

            </small>

            <br>

            <small>

            Due :
            ${task.dueDate || "Not Set"}

            </small>

        </div>

        <div>

            <button class="primary-btn completeBtn">

            ${task.completed ? "Completed" : "Complete"}

            </button>

            <button class="deleteBtn">

            Delete

            </button>

        </div>

        `;

        if(task.completed){

            li.classList.add("completed");

        }

        li.querySelector(".completeBtn")

        .addEventListener("click",()=>{

            tasks[index].completed = !tasks[index].completed;

            saveTasks();

            displayTasks();

        });

        li.querySelector(".deleteBtn")

        .addEventListener("click",()=>{

            tasks.splice(index,1);

            saveTasks();

            displayTasks();

        });

        taskList.appendChild(li);

    });

    updateStatistics();

}


/*==========================
      LOCAL STORAGE
==========================*/

function saveTasks(){

    localStorage.setItem(

        "studyTasks",

        JSON.stringify(tasks)

    );

}


/*==========================
      SEARCH TASK
==========================*/

searchTask.addEventListener("keyup",function(){

    const value =

    this.value.toLowerCase();

    const items =

    document.querySelectorAll("#taskList li");

    items.forEach(item=>{

        item.style.display =

        item.innerText.toLowerCase()

        .includes(value)

        ?

        "flex"

        :

        "none";

    });

});


/*==========================
      PRODUCTIVITY STATS
==========================*/

function updateStatistics(){

    const total = tasks.length;

    const completed =

    tasks.filter(task=>task.completed).length;

    const pending = total-completed;

    totalTasks.innerText = total;

    completedTasks.innerText = completed;

    pendingTasks.innerText = pending;

    const percent =

    total===0

    ?

    0

    :

    Math.round((completed/total)*100);

    productivity.innerText = percent+"%";

}
/*=========================================
        POMODORO TIMER
==========================================*/

let minutes = 25;
let seconds = 0;
let timer = null;

const timeDisplay = document.getElementById("time");

function updateTimer() {

    timeDisplay.innerText =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");

}

updateTimer();

document.getElementById("startBtn").addEventListener("click", function () {

    if (timer !== null) return;

    timer = setInterval(() => {

        if (seconds === 0) {

            if (minutes === 0) {

                clearInterval(timer);

                timer = null;

                showToast("🎉 Pomodoro Session Completed!");

                return;

            }

            minutes--;

            seconds = 59;

        } else {

            seconds--;

        }

        updateTimer();

    }, 1000);

});

document.getElementById("pauseBtn").addEventListener("click", function () {

    clearInterval(timer);

    timer = null;

});

document.getElementById("resetBtn").addEventListener("click", function () {

    clearInterval(timer);

    timer = null;

    minutes = 25;

    seconds = 0;

    updateTimer();

});


/*=========================================
        DARK MODE
==========================================*/

const body = document.body;

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    body.classList.add("dark");

}

themeBtn.addEventListener("click", () => {

    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

    } else {

        localStorage.setItem("theme", "light");

    }

});


/*=========================================
        SMOOTH SCROLL
==========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))

        .scrollIntoView({

            behavior: "smooth"

        });

    });

});


/*=========================================
        TOAST NOTIFICATION
==========================================*/

function showToast(message) {

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.innerText = message;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    }, 100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 500);

    }, 3000);

}


/*=========================================
        PAGE LOADED
==========================================*/

window.addEventListener("load", () => {

    showToast("👋 Welcome to StudyMate Pro!");

});


/*=========================================
        PROGRESS BAR ANIMATION
==========================================*/

window.addEventListener("load", () => {

    const bars = document.querySelectorAll(".progress");

    bars.forEach(bar => {

        const width = bar.style.width;

        bar.style.width = "0";

        setTimeout(() => {

            bar.style.width = width;

        }, 500);

    });

});