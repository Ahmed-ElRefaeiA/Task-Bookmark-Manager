# ✅ Task & Bookmark Manager

A clean, responsive productivity app for managing your **tasks** and **bookmarks** in one place. Everything is saved in your browser, so your data is still there when you come back. It is built with pure HTML, CSS and JavaScript, with no frameworks and no backend.

**[🚀 Live Demo](https://ahmed-elrefaeia.github.io/Task-Bookmark-Manager/)**

---

## ✨ Features

### 📝 Tasks
- Add new tasks
- Mark tasks as completed with a checkbox (completed tasks are crossed out)
- Edit or delete any task (with a confirmation before deleting)
- Live item counter badge

### 🔖 Bookmarks
- Save websites with a title and a URL
- Open bookmarks in a new tab with one click
- Edit or delete any bookmark
- Live item counter badge

### 🌟 General
- **Saved automatically:** your tasks and bookmarks are stored in the browser's `localStorage`
- **Friendly empty states:** helpful messages when a list is empty
- **Responsive layout:** two columns on desktop, one column on tablets and phones
- **Modern design:** soft cards, rounded corners, smooth transitions and Font Awesome icons, styled with CSS variables

## 🛠️ Built With

- **HTML5:** page structure and form validation
- **CSS3:** Grid, Flexbox, custom properties (variables) and media queries
- **JavaScript (vanilla):** DOM manipulation, event delegation and `localStorage`
- **[Font Awesome 6](https://fontawesome.com/):** icons

## 📁 Project Structure

```text
Task-Bookmark-Manager/
├── index.html      # Page structure and forms
├── Css/
│   └── main.css    # All styles
└── Js/
    └── home.js     # Tasks and bookmarks logic
```

## 🚀 Getting Started

No installation or build step is needed.

```bash
# 1. Clone the repository
git clone https://github.com/Ahmed-ElRefaeiA/Task-Bookmark-Manager.git

# 2. Go into the project folder
cd Task-Bookmark-Manager

# 3. Open index.html in your browser
```

For a better development experience, use the **Live Server** extension in VS Code.

## 💾 How Your Data Is Stored

The app saves two lists in your browser's `localStorage`, under the keys `tasks` and `bookmarks`. This means:

- Your data stays on your device and is never sent to a server.
- It is separate for each browser and each device.
- Clearing your browser data will also clear your tasks and bookmarks.

## 🤝 Contributing

Suggestions and improvements are welcome. Feel free to open an issue or submit a pull request.

## 👤 Author

**Ahmed ElRefaei**

- GitHub: [@Ahmed-ElRefaeiA](https://github.com/Ahmed-ElRefaeiA)

---

⭐ If you like this project, consider giving it a star!
