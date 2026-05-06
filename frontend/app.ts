const API = "http://localhost:3000/todos";

async function loadTasks() {
  const res = await fetch(API);
  const tasks = await res.json();

  const list = document.getElementById("taskList")!;
  list.innerHTML = "";

  tasks.forEach((task: any) => {
    const li = document.createElement("li");
    li.textContent = task.text;

    const btn = document.createElement("button");
    btn.textContent = "X";

    btn.onclick = async () => {
      await fetch(`${API}/${task._id}`, { method: "DELETE" });
      loadTasks();
    };

    li.appendChild(btn);
    list.appendChild(li);
  });
}

async function addTask() {
  const input = document.getElementById("taskInput") as HTMLInputElement;

  if (!input.value) return;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: input.value })
  });

  input.value = "";
  loadTasks();
}


loadTasks();