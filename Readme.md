# 🧩 Kanban Task Board (React + Vite)

A Trello-like task management application built using React. This project demonstrates core React concepts like components, state management using useState, props, and modern UI interactions like drag-and-drop.

---

🌐 **Live Demo:** https://kanban-board-chi-indol.vercel.app/

## 🚀 Features

### ✅ Level 1 (Core Features)
- Add new tasks to "To Do"
- Delete tasks
- Move tasks between:
  - To Do
  - In Progress
  - Done

### 🎯 Level 2 (Enhancements)
- Edit tasks inline (click to edit)
- Priority system:
  - 🔴 High
  - 🟡 Medium
  - 🟢 Low
- Tasks saved in localStorage (persists after refresh)

### 💼 Level 3 (Advanced)
- Drag and Drop (using dnd-kit)
- Search/filter tasks by name
- Smooth UI interactions

---

## 🛠️ Tech Stack

- React (with Vite)
- JavaScript (JSX)
- CSS / Tailwind (optional)
- dnd-kit (for drag and drop)

---

## 📦 Installation

```bash
git clone https://github.com/aafrin-sayyad/kanban-board.git
cd kanban-board
npm install


▶️ How to Run the Project (CMD)

Follow these steps in Command Prompt:

Open Command Prompt
Navigate to your project folder:
cd path\to\your\kanban-board


Example:

cd Desktop\kanban-board

Install dependencies (only first time):
npm install

Start the development server:
npm run dev

Open browser and go to:
http://localhost:5173/

🌐 Deployment

Deployed using Vercel.

Steps:

Push project to GitHub
Go to https://vercel.com
Import repository
Click Deploy
🧠 Concepts Used
useState for managing tasks
Props for passing data between components
Lifting state up
Conditional rendering
Event handling
LocalStorage API
Drag-and-drop logic
📂 Project Structure
src/
 ├── components/
 │    ├── TaskCard.jsx
 │    ├── Column.jsx
 │    ├── TaskInput.jsx
 │    └── SearchBar.jsx
 ├── App.jsx
 ├── main.jsx
 └── styles.css

⚠️ Challenges Faced
Managing state updates correctly when moving tasks
Drag-and-drop setup was confusing initially
Handling localStorage sync with state
Editing tasks without breaking UI
📌 Future Improvements
Add due dates
Add user authentication
Backend integration (MongoDB / Firebase)
Dark mode
🎥 Demo

(Attach your 3-minute demo video link here)

🙌 Author

Aafrin Sayyad
