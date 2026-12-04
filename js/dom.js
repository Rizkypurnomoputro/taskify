// dom.js – everything that touches the task list DOM

export function renderTasks(tasks, list, { filter = "all", enterId = null } = {}) {
  const shown = tasks.filter((t) => filter === "all" || (filter === "done") === t.done);
  list.replaceChildren(...shown.map((t) => createItem(t, t.id === enterId)));
}

function createItem(task, entering) {
  const li = document.createElement("li");
  li.dataset.id = task.id;
  li.draggable = true;
  li.className = ["task", task.done && "done", entering && "enter"].filter(Boolean).join(" ");
  li.innerHTML = `
    <button type="button" class="check" role="checkbox" aria-checked="${task.done}" aria-label="Mark task as done">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg>
    </button>
    <span class="title"></span>
    <div class="actions">
      <button type="button" class="edit-btn" aria-label="Edit task">✎</button>
      <button type="button" class="delete-btn" aria-label="Delete task">✕</button>
    </div>`;
  li.querySelector(".title").textContent = task.title; // textContent = safe from HTML injection
  return li;
}

// Inline editing (replaces the old prompt() popup)
export function startEdit(li, current, onDone) {
  const input = document.createElement("input");
  input.type = "text";
  input.className = "edit-input";
  input.value = current;
  input.maxLength = 120;
  input.setAttribute("aria-label", "Edit task title");

  li.classList.add("editing");
  li.draggable = false;
  li.querySelector(".title").replaceWith(input);
  input.focus();
  input.select();

  let finished = false;
  const finish = (save) => {
    if (finished) return;
    finished = true;
    onDone(save ? input.value.trim() : null);
  };
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") finish(true);
    else if (e.key === "Escape") finish(false);
  });
  input.addEventListener("blur", () => finish(true));
}
