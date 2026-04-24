
---

# 📄 `Prompts.md`

```markdown
# 🧠 Prompts.md (Development Notes + AI Help)

This file contains prompts I used during development and small issues where I took help.

---

## 🔹 Initial Setup

**Prompt:**
"How to create a React project using Vite step by step"

**Used for:**
- Setting up project using `npm create vite@latest`
- Understanding folder structure

---

## 🔹 useState Logic

**Prompt:**
"Explain useState in React with example for task list"

**Learning:**
- State controls UI
- Updating state re-renders UI automatically

---

## 🔹 Adding Tasks

**Prompt:**
"How to add items dynamically to an array in React useState"

**Issue Faced:**
Tasks were not updating → fixed by using spread operator:
```js
setTasks([...tasks, newTask]);
