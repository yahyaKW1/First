const form = document.getElementById("add-form");
const input = document.getElementById("new-task");
const list = document.getElementById("list");
const empty = document.getElementById("empty");
const footer = document.getElementById("footer");
const count = document.getElementById("count");
const clearBtn = document.getElementById("clear");

let tasks = load();

function load() {
  try {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  } catch {
    return [];
  }
}

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  list.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = task.done;
    check.setAttribute("aria-label", "Mark done");
    check.addEventListener("change", () => {
      task.done = check.checked;
      save();
      render();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    const del = document.createElement("button");
    del.className = "delete";
    del.type = "button";
    del.textContent = "×";
    del.setAttribute("aria-label", "Delete task");
    del.addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      save();
      render();
    });

    li.append(check, text, del);
    list.appendChild(li);
  });

  const left = tasks.filter((t) => !t.done).length;
  const hasDone = tasks.some((t) => t.done);

  empty.hidden = tasks.length > 0;
  footer.hidden = tasks.length === 0;
  count.textContent = left === 1 ? "1 task left" : left + " tasks left";
  clearBtn.hidden = !hasDone;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.push({ id: Date.now(), text: text, done: false });
  input.value = "";
  save();
  render();
});

clearBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.done);
  save();
  render();
});

render();