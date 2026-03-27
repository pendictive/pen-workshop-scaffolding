import {TaskManager} from './app'
import {formatDate,  generateId} from './utils'
import { Priority, TaskStatus } from './types'

const app = document.querySelector<HTMLDivElement>('#app')!

const manager = new TaskManager()

// seed some demo tasks
manager.addTask("Set up the project tooling",Priority.HIGH)
manager.addTask( "Learn about TypeScript configuration",Priority.MEDIUM)
manager.addTask("Configure linting and formatting", Priority.LOW)
manager.addTask("Write project documentation",Priority.MEDIUM  )

function render() {
    const tasks = manager.getAllTasks()
    const completedCount = manager.getTasksByStatus(TaskStatus.DONE).length
    const totalCount = tasks.length

    app.innerHTML = `
    <div style="max-width: 600px; margin: 2rem auto; font-family: system-ui, sans-serif;">
      <h1>Task Manager</h1>
      <p>${completedCount} of ${totalCount} tasks completed</p>
      <div>
        ${tasks.map(task => `
          <div style="padding: 0.75rem; margin: 0.5rem 0; border: 1px solid #ddd; border-radius: 4px; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <strong>${task.title}</strong>
              <br/>
              <small>Priority: ${task.priority} | Status: ${task.status} | Created: ${formatDate(task.createdAt)}</small>
            </div>
            <div>
              ${task.status !== TaskStatus.DONE
                ? `<button onclick="window.__completeTask('${task.id}')">Done</button>`
                : '<span>&#10003;</span>'
              }
              <button onclick="window.__deleteTask('${task.id}')">Delete</button>
            </div>
          </div>
        `).join('')}
      </div>
      <form id="add-form" style="margin-top: 1rem; display: flex; gap: 0.5rem;">
        <input type="text" id="task-input" placeholder="New task..." style="flex: 1; padding: 0.5rem;" />
        <select id="priority-select" style="padding: 0.5rem;">
          <option value="low">Low</option>
          <option value="medium" selected>Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit" style="padding: 0.5rem 1rem;">Add</button>
      </form>
    </div>
  `

    document.querySelector('#add-form')?.addEventListener('submit', (e) => {
        e.preventDefault()
        const input = document.querySelector<HTMLInputElement>('#task-input')!
        const select = document.querySelector<HTMLSelectElement>('#priority-select')!
        const title = input.value.trim()
        if (title) {
            manager.addTask(title, select.value as Priority)
            render()
        }
    })
}

// expose to inline onclick handlers
;(window as any).__completeTask = (id: string) => {
    manager.completeTask(id)
    render()
}
;(window as any).__deleteTask = (id: string) => {
    manager.deleteTask(id)
    render()
}

render()
