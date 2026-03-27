import { Priority, TaskStatus } from "@/lib";
import { TaskManager, renderTaskList } from "@/features/tasks";

const app = document.querySelector<HTMLDivElement>("#app")!;
const manager = new TaskManager();

manager.addTask("Set up the project tooling", Priority.HIGH);
manager.addTask("Learn about TypeScript configuration", Priority.MEDIUM);
manager.addTask("Configure linting and formatting", Priority.LOW);
manager.addTask("Write project documentation", Priority.MEDIUM);

function render(): void {
  const tasks = manager.getAllTasks();
  const completedCount = manager.getTasksByStatus(TaskStatus.DONE).length;
  const totalCount = tasks.length;

  app.innerHTML = renderTaskList(tasks, completedCount, totalCount);

  document.querySelector("#add-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.querySelector<HTMLInputElement>("#task-input")!;
    const select = document.querySelector<HTMLSelectElement>("#priority-select")!;
    const title = input.value.trim();
    if (title) {
      manager.addTask(title, select.value as Priority);
      render();
    }
  });
}

// Expose to inline onclick handlers
(window as Record<string, unknown>).__completeTask = (id: string) => {
  manager.completeTask(id);
  render();
};
(window as Record<string, unknown>).__deleteTask = (id: string) => {
  manager.deleteTask(id);
  render();
};

render();
