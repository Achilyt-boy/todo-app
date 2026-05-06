const API = "http://localhost:5000/todos";


async function loadTodos() {
  const res = await fetch(API);
  const data = await res.json();

  const list = document.getElementById("todoList");
  list.innerHTML = "";

  data.forEach(todo => {
    const li = document.createElement("li");

    if (todo.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <div style="display:flex; align-items:center; gap:10px;">
        <input type="checkbox" ${todo.completed ? "checked" : ""}
          onclick="toggleTodo('${todo._id}')"/>

        <span>${todo.text}</span>
      </div>

      <button class="delete-btn" onclick="deleteTodo('${todo._id}')">X</button>
    `;

    list.appendChild(li);
  });
}


document.getElementById("todoInput")
.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTodo();
  }
});

async function toggleTodo(id) {
  console.log("Toggling ID:", id);

  await fetch(`${API}/${id}`, {
    method: "PUT"
  });

  loadTodos();
}


async function addTodo() {
  const input = document.getElementById("todoInput");

  if (!input.value.trim()) return;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: input.value })
  });

  input.value = "";
  loadTodos();
}


async function deleteTodo(id) {
  const el = document.querySelector(`[onclick="deleteTodo('${id}')"]`)
    ?.parentElement;

  if (el) {
    el.style.transform = "scale(0)";
    el.style.opacity = "0";
  }

  setTimeout(async () => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    loadTodos();
  }, 200);
}


loadTodos();