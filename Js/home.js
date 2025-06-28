// --- Task Elements ---
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const tasksContainer = document.getElementById('tasks-container');
const taskCount = document.getElementById('task-count');

// --- Bookmark Elements ---
const bookmarkForm = document.getElementById('bookmark-form');
const bookmarkTitle = document.getElementById('bookmark-title');
const bookmarkUrl = document.getElementById('bookmark-url');
const bookmarksContainer = document.getElementById('bookmarks-container');
const bookmarkCount = document.getElementById('bookmark-count');


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  tasksContainer.innerHTML = "";

  if (tasks.length === 0) {
    tasksContainer.innerHTML = `<div class="empty-state"><p>No tasks yet. Add one above!</p></div>`;
    updateTaskCount();
    return;
  }

  tasks.forEach(task => {
    const taskElementHTML = `
            <div class="item ${task.completed
              ? "completed"
              : ""}" data-id="${task.id}">
                <input type="checkbox" class="task-checkbox" ${task.completed
                  ? "checked"
                  : ""}>
                <div class="task-content">${task.text}</div>
                <div class="actions">
                    <button class="action-btn edit-btn"><i class="fas fa-edit"></i></button>
                    <button class="action-btn delete-btn"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `;
    tasksContainer.innerHTML += taskElementHTML;
  });

  updateTaskCount();
}


function updateTaskCount() {
  const numberOfTasks = tasks.length;

  if (numberOfTasks === 1) {
    taskCount.textContent = "1 item";
  } else {
    taskCount.textContent = `${numberOfTasks} items`;
  }
}


function deleteTask(id) {
  if (confirm("Are you sure you want to delete this task?")) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
  }
}

function editTask(id) {
  const taskToEdit = tasks.find(task => task.id === id);

  const newText = prompt("Edit your task:", taskToEdit.text);

  if (newText !== null && newText.trim() !== "") {
    taskToEdit.text = newText.trim();
    saveTasks();
    renderTasks();
  }
}

// --- EVENT LISTENERS ---

taskForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const taskText = taskInput.value.trim();

  if (taskText !== "") {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false
    };
    tasks.push(newTask);

    taskInput.value = "";

    saveTasks();
    renderTasks();
  } else {
    alert("Please enter a task before submitting.");
  }
});

tasksContainer.addEventListener("click", function(e) {
  const clickedItem = e.target.closest(".item");
  if (!clickedItem) return;

  const taskId = Number(clickedItem.dataset.id);

  if (e.target.classList.contains("task-checkbox")) {
    const task = tasks.find(t => t.id === taskId);
    task.completed = !task.completed;
    saveTasks();
    renderTasks();
  }

  if (e.target.closest(".delete-btn")) {
    deleteTask(taskId);
  }

  if (e.target.closest(".edit-btn")) {
    editTask(taskId);
  }
});


function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    tasksContainer.innerHTML = '';
    if (tasks.length === 0) {
        tasksContainer.innerHTML = `<div class="empty-state"><p>No tasks yet. Add one above!</p></div>`;
    } else {
        tasks.forEach(task => {
            const taskElementHTML = `
                <div class="item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                    <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                    <div class="task-content">${task.text}</div>
                    <div class="actions">
                        <button class="action-btn edit-btn"><i class="fas fa-edit"></i></button>
                        <button class="action-btn delete-btn"><i class="fas fa-trash"></i></button>
                    </div>
                </div>`;
            tasksContainer.innerHTML += taskElementHTML;
        });
    }
    updateTaskCount();
}

function updateTaskCount() {
    const numberOfTasks = tasks.length;
    taskCount.textContent = `${numberOfTasks} ${numberOfTasks === 1 ? 'item' : 'items'}`;
}

function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        renderTasks();
    }
}

function editTask(id) {
    const taskToEdit = tasks.find(task => task.id === id);
    const newText = prompt("Edit your task:", taskToEdit.text);
    if (newText !== null && newText.trim() !== '') {
        taskToEdit.text = newText.trim();
        saveTasks();
        renderTasks();
    }
}


// ==========================================================
// --- BOOKMARK
// ===========================================================

function saveBookmarks() {
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
}

function renderBookmarks() {
    bookmarksContainer.innerHTML = '';
    if (bookmarks.length === 0) {
        bookmarksContainer.innerHTML = `<div class="empty-state"><p>No bookmarks yet. Add one above!</p></div>`;
    } else {
        bookmarks.forEach(bookmark => {
            const bookmarkElementHTML = `
                <div class="item" data-id="${bookmark.id}">
                    <i class="fas fa-bookmark bookmark-icon" style="color: var(--accent);"></i>
                    <div class="bookmark-content">
                        <a href="${bookmark.url}" target="_blank" class="bookmark-title">${bookmark.title}</a>
                        <div class="bookmark-url">${bookmark.url}</div>
                    </div>
                    <div class="actions">
                        <button class="action-btn edit-btn"><i class="fas fa-edit"></i></button>
                        <button class="action-btn delete-btn"><i class="fas fa-trash"></i></button>
                    </div>
                </div>`;
            bookmarksContainer.innerHTML += bookmarkElementHTML;
        });
    }
    updateBookmarkCount();
}

function updateBookmarkCount() {
    const numberOfBookmarks = bookmarks.length;
    bookmarkCount.textContent = `${numberOfBookmarks} ${numberOfBookmarks === 1 ? 'item' : 'items'}`;
}

function deleteBookmark(id) {
    if (confirm('Are you sure you want to delete this bookmark?')) {
        bookmarks = bookmarks.filter(bookmark => bookmark.id !== id);
        saveBookmarks();
        renderBookmarks();
    }
}

function editBookmark(id) {
    const bookmarkToEdit = bookmarks.find(bookmark => bookmark.id === id);
    const newTitle = prompt("Edit bookmark title:", bookmarkToEdit.title);
    if (newTitle === null || newTitle.trim() === '') return;

    const newUrl = prompt("Edit bookmark URL:", bookmarkToEdit.url);
    if (newUrl === null || newUrl.trim() === '') return;

    bookmarkToEdit.title = newTitle.trim();
    bookmarkToEdit.url = newUrl.trim();
    saveBookmarks();
    renderBookmarks();
}


taskForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const taskText = taskInput.value.trim();
    if (taskText !== '') {
        tasks.push({ id: Date.now(), text: taskText, completed: false });
        taskInput.value = "";
        saveTasks();
        renderTasks();
    } else {
        alert("Please enter a task.");
    }
});

bookmarkForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const title = bookmarkTitle.value.trim();
    let url = bookmarkUrl.value.trim();

    if (title && url) {
        if (!/^https?:\/\//i.test(url)) {
            url = 'https://' + url;
        }
        bookmarks.push({ id: Date.now(), title, url });
        bookmarkTitle.value = "";
        bookmarkUrl.value = "";
        saveBookmarks();
        renderBookmarks();
    } else {
        alert("Please enter both a title and a URL for the bookmark.");
    }
});


tasksContainer.addEventListener('click', function(e) {
    const clickedItem = e.target.closest('.item');
    if (!clickedItem) return;
    const taskId = Number(clickedItem.dataset.id);

    if (e.target.classList.contains('task-checkbox')) {
        const task = tasks.find(t => t.id === taskId);
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
    } else if (e.target.closest('.delete-btn')) {
        deleteTask(taskId);
    } else if (e.target.closest('.edit-btn')) {
        editTask(taskId);
    }
});

bookmarksContainer.addEventListener('click', function(e) {
    const clickedItem = e.target.closest('.item');
    if (!clickedItem) return;
    const bookmarkId = Number(clickedItem.dataset.id);

    if (e.target.closest('.delete-btn')) {
        deleteBookmark(bookmarkId);
    } else if (e.target.closest('.edit-btn')) {
        editBookmark(bookmarkId);
    }
});

renderTasks();
renderBookmarks();