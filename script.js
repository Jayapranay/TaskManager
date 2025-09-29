const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');
const darkModeToggle = document.getElementById('darkModeToggle');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Dark mode toggle
darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Render tasks
function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const dueDate = new Date(task.due);
        const now = new Date();
        const diffTime = dueDate - now;
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        const countdown = diffDays >= 0 ? `${diffDays} day(s) left` : `Overdue`;

        const priorityClass = task.priority === 'High' ? 'danger' :
                              task.priority === 'Medium' ? 'warning' : 'success';

        const taskCard = document.createElement('div');
        taskCard.className = 'col-md-4 task-card';
        taskCard.setAttribute('draggable', true);
        taskCard.innerHTML = `
            <div class="card p-3">
                <h6>${task.title} <span class="badge bg-${priorityClass}">${task.priority}</span></h6>
                <p>${task.desc}</p>
                <small>Due: ${task.due} | ${countdown}</small>
                <div class="mt-2">
                    <button class="btn btn-sm btn-success me-1" onclick="completeTask(${index})">Complete</button>
                    <button class="btn btn-sm btn-warning me-1" onclick="editTask(${index})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteTask(${index})">Delete</button>
                </div>
            </div>
        `;
        taskList.appendChild(taskCard);

        // Drag & Drop
        taskCard.addEventListener('dragstart', e => e.dataTransfer.setData('text/plain', index));
        taskCard.addEventListener('dragover', e => e.preventDefault());
        taskCard.addEventListener('drop', e => {
            const draggedIndex = e.dataTransfer.getData('text');
            const targetIndex = index;
            [tasks[draggedIndex], tasks[targetIndex]] = [tasks[targetIndex], tasks[draggedIndex]];
            saveTasks();
            renderTasks();
        });
    });
}

// Add Task
taskForm.addEventListener('submit', e => {
    e.preventDefault();
    const newTask = {
        title: taskTitle.value,
        desc: taskDesc.value,
        due: taskDue.value,
        priority: taskPriority.value,
        completed: false
    };
    tasks.push(newTask);
    saveTasks();
    taskForm.reset();
    renderTasks();
});

// Edit Task
function editTask(index) {
    const task = tasks[index];
    taskTitle.value = task.title;
    taskDesc.value = task.desc;
    taskDue.value = task.due;
    taskPriority.value = task.priority;
    deleteTask(index);
}

// Delete Task
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// Complete Task
function completeTask(index) {
    tasks[index].completed = true;
    alert('Task marked as completed!');
    renderTasks();
}

// Save to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Initial render
renderTasks();
