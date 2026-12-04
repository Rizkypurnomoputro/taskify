// dragndrop.js – drag to reorder tasks (desktop, HTML5 drag & drop)
export function enableDragAndDrop(list, onReorder) {
  let dragging = null;

  list.addEventListener("dragstart", (e) => {
    const li = e.target.closest("li");
    if (!li || li.classList.contains("editing")) return e.preventDefault();
    dragging = li;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", li.dataset.id);
    requestAnimationFrame(() => li.classList.add("dragging"));
  });

  list.addEventListener("dragover", (e) => {
    if (!dragging) return;
    e.preventDefault();
    const after = [...list.querySelectorAll("li:not(.dragging)")].find((el) => {
      const r = el.getBoundingClientRect();
      return e.clientY < r.top + r.height / 2;
    });
    list.insertBefore(dragging, after ?? null);
  });

  list.addEventListener("drop", (e) => e.preventDefault());

  list.addEventListener("dragend", () => {
    if (!dragging) return;
    dragging.classList.remove("dragging");
    dragging = null;
    onReorder([...list.children].map((li) => li.dataset.id));
  });
}
