const KEY = "taskify-tasks";

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export function getTasks() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY)) || [];
    // Normalise older saved tasks (they had no id / done flag)
    return raw
      .map((t) => ({ id: t.id || uid(), title: String(t.title ?? "").trim(), done: !!t.done }))
      .filter((t) => t.title);
  } catch {
    return [];
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  } catch {
    /* storage full or blocked – app still works for this session */
  }
}
