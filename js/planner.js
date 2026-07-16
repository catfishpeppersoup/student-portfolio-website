(function () {
  "use strict";

  const taskForm = document.getElementById("task-form");
  const taskTitleInput = document.getElementById("task-title");
  const taskDateInput = document.getElementById("task-date");
  const taskPriorityInput = document.getElementById("task-priority");
  const taskListElement = document.getElementById("task-list");
  const progressSummaryElement = document.getElementById("progress-summary");
  const filterBar = document.getElementById("filters");
  const clearButton = document.getElementById("clear-completed");

  if (!taskForm) return;

  const STORAGE_KEY = "academic-tasks";

  let tasks = loadTasks();
  let currentFilter = "all";

  function loadTasks() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || seedTasks();
    } catch (loadError) {
      return seedTasks();
    }
  }
  function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }
  function seedTasks() {
    return [
      {
        id: createTaskId(),
        title: "Submit Data Structures assignment",
        due: "",
        priority: "high",
        done: false,
      },
      {
        id: createTaskId(),
        title: "Read Chapter 4 Web Technologies",
        due: "",
        priority: "medium",
        done: true,
      },
      {
        id: createTaskId(),
        title: "Group project meeting",
        due: "",
        priority: "low",
        done: false,
      },
    ];
  }
  function createTaskId() {
    return "task-" + Math.random().toString(36).slice(2, 9);
  }

  taskForm.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();
    const enteredTitle = taskTitleInput.value.trim();
    if (!enteredTitle) {
      taskTitleInput.focus();
      return;
    }
    tasks.unshift({
      id: createTaskId(),
      title: enteredTitle,
      due: taskDateInput.value,
      priority: taskPriorityInput.value,
      done: false,
    });
    saveTasks();
    renderTasks();
    taskForm.reset();
    taskPriorityInput.value = "medium";
    taskTitleInput.focus();
  });

  taskListElement.addEventListener("click", function (clickEvent) {
    const taskItemElement = clickEvent.target.closest(".task-item");
    if (!taskItemElement) return;
    const taskId = taskItemElement.dataset.id;

    if (clickEvent.target.closest(".delete")) {
      tasks = tasks.filter((task) => task.id !== taskId);
      saveTasks();
      renderTasks();
    } else if (
      clickEvent.target.closest(".checkbox") ||
      clickEvent.target.closest(".task-main")
    ) {
      const matchedTask = tasks.find((task) => task.id === taskId);
      if (matchedTask) {
        matchedTask.done = !matchedTask.done;
        saveTasks();
        renderTasks();
      }
    }
  });

  filterBar.addEventListener("click", function (clickEvent) {
    const filterButton = clickEvent.target.closest("button[data-filter]");
    if (!filterButton) return;
    currentFilter = filterButton.dataset.filter;
    filterBar
      .querySelectorAll("button")
      .forEach((button) => button.classList.remove("active"));
    filterButton.classList.add("active");
    renderTasks();
  });

  clearButton.addEventListener("click", function () {
    tasks = tasks.filter((task) => !task.done);
    saveTasks();
    renderTasks();
  });

  function renderTasks() {
    const visibleTasks = tasks.filter(function (task) {
      if (currentFilter === "active") return !task.done;
      if (currentFilter === "completed") return task.done;
      return true;
    });

    taskListElement.innerHTML = "";

    if (visibleTasks.length === 0) {
      taskListElement.innerHTML =
        '<li class="empty-state"><div class="emoji">🗓️</div>' +
        "<p>No tasks here yet. Add one above to get started!</p></li>";
    } else {
      visibleTasks.forEach(function (task) {
        taskListElement.appendChild(buildTaskItem(task));
      });
    }
    updateProgressSummary();
  }

  function buildTaskItem(task) {
    const listItem = document.createElement("li");
    listItem.className = "task-item" + (task.done ? " done" : "");
    listItem.dataset.id = task.id;

    const dueDateLabel = task.due ? "📅 " + formatDate(task.due) : "";
    listItem.innerHTML =
      '<span class="checkbox" role="checkbox" aria-checked="' +
      task.done +
      '" tabindex="0" title="Toggle complete">✓</span>' +
      '<div class="task-main">' +
      '<div class="task-title">' +
      escapeHtml(task.title) +
      "</div>" +
      '<div class="task-meta">' +
      '<span class="badge ' +
      task.priority +
      '">' +
      task.priority +
      "</span>" +
      (dueDateLabel ? "<span>" + dueDateLabel + "</span>" : "") +
      "</div>" +
      "</div>" +
      '<button class="delete" aria-label="Delete task" title="Delete">🗑️</button>';
    return listItem;
  }

  function updateProgressSummary() {
    const totalCount = tasks.length;
    const completedCount = tasks.filter((task) => task.done).length;
    const completedPercent = totalCount
      ? Math.round((completedCount / totalCount) * 100)
      : 0;
    progressSummaryElement.innerHTML =
      "<strong>" +
      completedCount +
      "</strong> of <strong>" +
      totalCount +
      "</strong> tasks completed (" +
      completedPercent +
      "%)";
  }

  function formatDate(isoDateString) {
    const parsedDate = new Date(isoDateString + "T00:00:00");
    if (isNaN(parsedDate)) return isoDateString;
    return parsedDate.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }
  function escapeHtml(unsafeText) {
    const temporaryElement = document.createElement("div");
    temporaryElement.textContent = unsafeText;
    return temporaryElement.innerHTML;
  }

  renderTasks();
})();
