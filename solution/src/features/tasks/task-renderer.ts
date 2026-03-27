import type { Task } from "@/lib";
import { TaskStatus, formatDate } from "@/lib";

export function renderTask(task: Task): string {
  const doneButton =
    task.status !== TaskStatus.DONE
      ? `<button onclick="window.__completeTask('${task.id}')">Done</button>`
      : "<span>&#10003;</span>";

  return `
    <div style="padding: 0.75rem; margin: 0.5rem 0; border: 1px solid #ddd; border-radius: 4px; display: flex; justify-content: space-between; align-items: center;">
      <div>
        <strong>${task.title}</strong>
        <br/>
        <small>Priority: ${task.priority} | Status: ${task.status} | Created: ${formatDate(task.createdAt)}</small>
      </div>
      <div>
        ${doneButton}
        <button onclick="window.__deleteTask('${task.id}')">Delete</button>
      </div>
    </div>
  `;
}

export function renderTaskList(tasks: Task[], completedCount: number, totalCount: number): string {
  return `
    <div style="max-width: 600px; margin: 2rem auto; font-family: system-ui, sans-serif;">
      <h1>Task Manager</h1>
      <p>${completedCount} of ${totalCount} tasks completed</p>
      <div>
        ${tasks.map((task) => renderTask(task)).join("")}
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
  `;
}
