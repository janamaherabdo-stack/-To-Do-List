let title = document.getElementById("title");
let tasks = document.getElementById("tasks");
let addBtn = document.getElementById("addBtn");
let massage = document.getElementById("massage");
let taskcount = document.getElementById("taskcount");
let taskList = document.getElementById("taskList");

let count = 0;
addBtn.addEventListener("click", function() {
                    let taskText = tasks.value;
                    if (taskText === "") {
                                        massage.textContent = "Please Enter New Task";
                                        return;
                    }

                    let li = document.createElement("li");
                    let taskSpan = document.createElement("span");
                    taskSpan.textContent = taskText;

                    let noteInput = document.createElement("input");
                    noteInput.type = "text";
                    noteInput.placeholder = "Add a note";

                    let deleteBtn = document.createElement("button");
                    deleteBtn.textContent = "Delete";

                    li.appendChild(taskSpan);
                    li.appendChild(noteInput);
                    li.appendChild(deleteBtn);
                    taskList.appendChild(li);

                    count++;
                    taskcount.textContent = count;

                    massage.textContent = "Task Added Successfully";
                    tasks.value = "";

                    deleteBtn.addEventListener("click", function () {
                                        li.remove();
                                        count--;
                                        taskcount.textContent = count;
                                        massage.textContent = "Task Deleted";
                    });
});