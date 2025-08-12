let getInputDescrition = document.getElementById("descrition");
let getInputDate = document.getElementById("date");
let getInputTitle = document.getElementById("title");
let getInputAdd = document.getElementById("add");
let getDisplayId = document.getElementById("list");

let arr = JSON.parse(localStorage.getItem("tasks")) || [];

// Function to render tasks from local storage
function renderTasks() {
    getDisplayId.innerHTML = ''; // Clear the list before rendering
    arr.forEach(task => {
        createTaskElement(task.title, task.description, task.date, task.completed);
    });
}

// Function to create a task element
function createTaskElement(title, description, date, completed) {
    let newElement = document.createElement("li");
    newElement.classList.add("list-item");

    // Create checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("checkbox");
    checkbox.checked = completed;

    // Create span for task text
    let textSpan = document.createElement("span");
    textSpan.textContent = `${title} - ${description} - ${date}`;
    if (completed) {
        textSpan.style.textDecoration = "line-through";
        textSpan.style.color = "gray";
    }

    // Create delete button
    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-button");
    deleteButton.addEventListener("click", function () {
        deleteTask(title, description, date);
    });

    // Add functionality to mark done
    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            textSpan.style.textDecoration = "line-through";
            textSpan.style.color = "gray";
            updateTaskCompletion(title, description, date, true);
        } else {
            textSpan.style.textDecoration = "none";
            textSpan.style.color = "black";
            updateTaskCompletion(title, description, date, false);
        }
    });

    // Append checkbox, text, and delete button to li
    newElement.appendChild(checkbox);
    newElement.appendChild(textSpan);
    newElement.appendChild(deleteButton);

    // Add list item to UL
    getDisplayId.appendChild(newElement);
}

// Function to update task completion status in local storage
function updateTaskCompletion(title, description, date, completed) {
    const taskIndex = arr.findIndex(task => task.title === title && task.description === description && task.date === date);
    if (taskIndex !== -1) {
        arr[taskIndex].completed = completed;
        localStorage.setItem("tasks", JSON.stringify(arr));
    }
}

// Function to delete a task
function deleteTask(title, description, date) {
    arr = arr.filter(task => !(task.title === title && task.description === description && task.date === date));
    localStorage.setItem("tasks", JSON.stringify(arr));
    renderTasks(); // Re-render the tasks
}


renderTasks();

getInputAdd.addEventListener("click", function () {
    let getInputDescritionValue = getInputDescrition.value;
    let getInputDateValue = getInputDate.value;
    let getInputTitleValue = getInputTitle.value;

    // Create a new task object
    let newTask = {
        title: getInputTitleValue,
        description: getInputDescritionValue,
        date: getInputDateValue,
        completed: false
    };

    // Add the new task to the array and local storage
    arr.push(newTask);
    localStorage.setItem("tasks", JSON.stringify(arr));

    // Create and display the new task element
    createTaskElement(getInputTitleValue, getInputDescritionValue, getInputDateValue, false);

    // Clear input fields
    getInputDescrition.value = "";
    getInputDate.value = "";
    getInputTitle.value = "";
});
