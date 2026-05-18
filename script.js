const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const progressBar = document.getElementById("progressBar");

function updateProgress() {
  const totalTasks = document.querySelectorAll(".taskText").length;

  const completedTasks = document.querySelectorAll(
    ".line-through"
  ).length;

  if (totalTasks === 0) {
    progressBar.style.width = "0%";
    return;
  }

  const progressPercent =
    (completedTasks / totalTasks) * 100;

  progressBar.style.width = `${progressPercent}%`;
}

addBtn.addEventListener("click", function () {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  emptyMessage.style.display = "none";

  const taskItem = document.createElement("div");

  taskItem.className =
    "flex justify-between items-center bg-white border border-gray-200 px-4 py-3 rounded-2xl shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-300";

  taskItem.innerHTML = `
    <span class="taskText cursor-pointer select-none text-gray-700 font-medium">
      ${taskText}
    </span>

    <button class="deleteBtn text-red-500 font-semibold hover:text-red-700 transition">
      Delete
    </button>
  `;

  taskList.appendChild(taskItem);

  const deleteBtn = taskItem.querySelector(".deleteBtn");
  const taskTextElement = taskItem.querySelector(".taskText");

  taskTextElement.addEventListener("click", function () {
    taskTextElement.classList.toggle("line-through");
    taskTextElement.classList.toggle("text-gray-400");

    updateProgress();
  });

  deleteBtn.addEventListener("click", function () {
    taskItem.remove();

    if (taskList.children.length === 1) {
      emptyMessage.style.display = "block";
    }

    updateProgress();
  });

  taskInput.value = "";

  updateProgress();
});

taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addBtn.click();
  }
});