"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const API = "http://localhost:3000/todos";
function loadTasks() {
    return __awaiter(this, void 0, void 0, function* () {
        const res = yield fetch(API);
        const tasks = yield res.json();
        const list = document.getElementById("taskList");
        list.innerHTML = "";
        tasks.forEach((task) => {
            const li = document.createElement("li");
            li.textContent = task.text;
            const btn = document.createElement("button");
            btn.textContent = "X";
            btn.onclick = () => __awaiter(this, void 0, void 0, function* () {
                yield fetch(`${API}/${task._id}`, { method: "DELETE" });
                loadTasks();
            });
            li.appendChild(btn);
            list.appendChild(li);
        });
    });
}
function addTask() {
    return __awaiter(this, void 0, void 0, function* () {
        const input = document.getElementById("taskInput");
        if (!input.value)
            return;
        yield fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: input.value })
        });
        input.value = "";
        loadTasks();
    });
}
loadTasks();
