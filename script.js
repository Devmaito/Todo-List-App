function addTask() {
  let taskInput = document.getElementById("task");
  let task = taskInput.value;

  if (task === "") return;

  let li = document.createElement("li");
  li.innerText = task;
  document.getElementById("list").appendChild(li);

  taskInput.value = "";
}




