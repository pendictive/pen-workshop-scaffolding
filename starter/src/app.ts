import { Task,Priority,TaskStatus, TaskFilter } from "./types";
import {generateId,formatDate} from "./utils"


export class TaskManager {
        private tasks: Task[] = []

    addTask(title: string,priority: Priority): Task {
      var id = generateId()
        var task: Task = {
            id: id,
            title: title,
            status: TaskStatus.TODO,
            priority: priority,
            createdAt: new Date(),
            updatedAt: new Date()
        }
        this.tasks.push(task)
        return task
    }

    completeTask(id: string): boolean {
        const task = this.tasks.find(t => t.id == id)
        if(task) {
            task.status = TaskStatus.DONE
            task.completedAt = new Date()
            task.updatedAt = new Date()
            return true
        }
        return false
    }

      deleteTask(id: string): boolean {
        const index = this.tasks.findIndex(t => t.id == id)
        if (index !== -1) {
          this.tasks.splice(index, 1)
              return true
        }
            return false
      }

    getAllTasks(): Task[] {
        return [...this.tasks]
    }

    getTasksByStatus( status: TaskStatus ): Task[] {
        return this.tasks.filter(t => t.status === status)
    }

    getTasksByPriority(priority: Priority):Task[]{
        return this.tasks.filter(t => t.priority === priority)
    }

    filterTasks(filter: TaskFilter): Task[] {
        let result = [...this.tasks]
        if (filter.status) {
            result = result.filter(t => t.status === filter.status)
        }
        if(filter.priority){
            result = result.filter(t => t.priority === filter.priority)
        }
        if (filter.searchTerm) {
            const term = filter.searchTerm.toLowerCase()
            result = result.filter(t => t.title.toLowerCase().includes(term))
        }
        return result
    }

    getStats(): { total: number, completed: number, pending: number, overdue: number } {
        const total = this.tasks.length
        const completed = this.tasks.filter(t => t.status == TaskStatus.DONE).length
        const pending = this.tasks.filter(t => t.status == TaskStatus.TODO || t.status == TaskStatus.IN_PROGRESS).length
        return { total, completed, pending, overdue: 0 }
    }

    updateTask(id: string, updates: Partial<Pick<Task, 'title' | 'priority' | 'status'>>): boolean {
      let task = this.tasks.find(t => t.id == id)
      if(!task) return false

      if(updates.title !== undefined) task.title = updates.title
      if(updates.priority !== undefined) task.priority = updates.priority
      if(updates.status !== undefined) {
        task.status = updates.status
        if(updates.status === TaskStatus.DONE){
          task.completedAt = new Date()
        }
      }
      task.updatedAt = new Date()
      return true
    }

    sortByPriority(): Task[] {
        const priorityOrder: Record<Priority, number> = {
            [Priority.HIGH]: 0,
            [Priority.MEDIUM]: 1,
            [Priority.LOW]: 2
        }
        return [...this.tasks].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
    }

    clearCompleted(): number {
        const before = this.tasks.length
        this.tasks = this.tasks.filter(t => t.status !== TaskStatus.DONE)
        return before - this.tasks.length
    }
}
