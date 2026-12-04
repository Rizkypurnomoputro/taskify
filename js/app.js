// app.js – state + event handling
import { getTasks, saveTasks, uid } from "./storage.js";
import { renderTasks, startEdit } from "./dom.js";
import { enableDragAndDrop } from "./dragndrop.js";

const $ = (s) => document.querySelector(s);
const form = $("#todo-form");
const input = $("#todo-input");
const list = $("#todo-list");
const empty = $("#empty");
const count = $("#count");
const clearBtn = $("#clear-done");
const filters = $("#filters");

let tasks = getTasks();
let filter = "all";

function draw(enterId = null) {
  renderTasks(tasks, list, { filter, enterId });
  const left = tasks.filter((t) => !t.done).length;
  count.textContent = `${left} task${left === 1 ? "" : "s"} left`;
  clearBtn.hidden = !tasks.some((t) => t.done);
  empty.hidden = list.children.length > 0;
  empty.textContent = tasks.length
    ? `No ${filter} tasks.`
    : "Nothing here yet. Add your first task";
  filters.querySelectorAll("button").forEach((b) => {
    const on = b.dataset.filter === filter;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", on);
  });
}

function commit(enterId = null) {
  saveTasks(tasks);
  draw(enterId);
}

function edit(li, task) {
  if (li.classList.contains("editing")) return;
  startEdit(li, task.title, (value) => {
    if (value && value !== task.title) {
      task.title = value;
      commit();
    } else draw();
  });
}

function remove(li, task) {
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    tasks = tasks.filter((t) => t !== task);
    commit();
  };
  li.classList.add("leaving");
  li.addEventListener("animationend", (e) => e.target === li && finish());
  setTimeout(finish, 400); // fallback (e.g. reduced motion)
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = input.value.trim();
  if (!title) {
    input.classList.remove("shake");
    void input.offsetWidth;
    input.classList.add("shake");
    return;
  }
  const task = { id: uid(), title, done: false };
  tasks.push(task);
  if (filter === "done") filter = "all";
  input.value = "";
  commit(task.id);
});

list.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  const li = e.target.closest("li");
  const task = li && tasks.find((t) => t.id === li.dataset.id);
  if (!btn || !task) return;
  if (btn.classList.contains("check")) {
    task.done = !task.done;
    commit();
  } else if (btn.classList.contains("edit-btn")) edit(li, task);
  else if (btn.classList.contains("delete-btn")) remove(li, task);
});

list.addEventListener("dblclick", (e) => {
  const li = e.target.closest("li");
  const task =
    li &&
    e.target.closest(".title") &&
    tasks.find((t) => t.id === li.dataset.id);
  if (task) edit(li, task);
});

filters.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  filter = b.dataset.filter;
  draw();
});

clearBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.done);
  commit();
});

// Reorder works even while a filter is active: only the visible tasks swap places.
enableDragAndDrop(list, (ids) => {
  const queue = ids.map((id) => tasks.find((t) => t.id === id));
  const visible = new Set(ids);
  tasks = tasks.map((t) => (visible.has(t.id) ? queue.shift() : t));
  saveTasks(tasks);
});

draw();
