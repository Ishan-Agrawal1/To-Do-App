let inp = document.getElementById("new-task");
let addBtn = document.getElementById("add-task");
let ul = document.getElementById("task-list");

let count = 0;

let noTasksMessage = () => {
           let noTasksMessage = document.createElement("li");
           noTasksMessage.innerText = "No tasks available.";
           noTasksMessage.id = "no-tasks";
           noTasksMessage.className = "noTask";
           ul.appendChild(noTasksMessage);
}

let removeNoTasksMessage = () => {
    let message = document.getElementById("no-tasks");
    if (message) {
        message.remove();
    }
};

// Initialize the task list with a message if no tasks are present
noTasksMessage(count);

addBtn.addEventListener("click", function() {
    if (inp.value.trim() === "") {
        alert("Please enter a task.");
        return; // Exit if the input is empty
    }
    removeNoTasksMessage();
    count++;
    addElement();
    inp.value = ""; // Clear the input field after adding the task
});

inp.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        if (inp.value.trim() === "") {
            alert("Please enter a task.");
            return; // Exit if the input is empty
        }
        removeNoTasksMessage();
        count++;
        addElement();
        inp.value = ""; // Clear the input field after adding the task
    }
});

let addElement = () => {
    let li = document.createElement("li");
    li.innerHTML = `<span>${inp.value}</span>`;
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete-task";
    deleteBtn.addEventListener("click", function() {
        ul.removeChild(li);
        count--;
        console.log(count);
        if (count === 0) {
            noTasksMessage();
        }
    });
    li.appendChild(deleteBtn);
    ul.appendChild(li);
}

