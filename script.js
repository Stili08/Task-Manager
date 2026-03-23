const api = 'http://localhost:3000/tasks';
let tasks = [];       
let unfinished = false;  
async function loadTasks() {
const response = await fetch(api);
tasks = await response.json(); 
displayTasks();
}
async function addTask() {
const input = document.getElementById('taskInput');
const title = input.value.trim();
if (!title) return;
const response = await fetch(api, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ title }),
});
const newTask = await response.json();
tasks.push(newTask);
input.value = '';
displayTasks();
}
function unfinishedTasks() {
unfinished = !unfinished;
displayTasks();
}
async function deleteTask(id) {
await fetch(`${api}/${id}`, { method: 'DELETE' });
tasks = tasks.filter(task => task.id !== id);
displayTasks();
}
async function toggleTask(id) {
const response = await fetch(`${api}/${id}/toggle`, { method: 'POST' });
const updated = await response.json();
tasks = tasks.map(task => task.id === id ? updated : task);
displayTasks();
}
function displayTasks() {
const list = document.getElementById('list-container');
const visible = 
unfinished ? tasks.filter(task => task.done === false) : tasks;
list.innerHTML = '';
visible.forEach(task => {
const li = document.createElement('li');
if (task.done) li.style.textDecoration = 'line-through';
li.innerHTML = `
<input type="checkbox" ${task.done ? 'checked' : ''} onchange="toggleTask(${task.id})">
<span>${task.title}</span>
<p style="color:black">[${task.done ? 'E perfunduar' : 'E paperfunduar'}]</p>
<button onclick="deleteTask(${task.id})" class="delete-btn">🗑️Fshi</button>
`;
list.appendChild(li);
});
}
document.getElementById('taskInput').addEventListener('keydown', event => {
if (event.key === 'Enter') addTask();
});
loadTasks();