import { defineStore } from 'pinia'
import axios from 'axios'

interface Task {
  id: string
  name: string
  description: string | null
  dueAt: string | null
  completedAt: string | null
  createdAt: string
}

interface CreateTaskInput {
  name: string
  description?: string
  dueAt?: string
}

interface UpdateTaskInput {
  name?: string
  description?: string
  dueAt?: string
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export const useTaskStore = defineStore('task', {
  state: () => ({
    tasks: [] as Task[],
    loading: false,
    error: null as string | null
  }),

  getters: {
    incompleteTasks: (state) => state.tasks.filter(task => !task.completedAt),
    completedTasks: (state) => state.tasks.filter(task => task.completedAt)
  },

  actions: {
    async fetchTasks(includeCompleted = false) {
      this.loading = true
      this.error = null
      try {
        const url = includeCompleted 
          ? `${API_BASE_URL}/tasks?includeCompleted=true`
          : `${API_BASE_URL}/tasks`
        const response = await axios.get(url)
        this.tasks = response.data
      } catch (err: any) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },

    async createTask(task: CreateTaskInput) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.post(`${API_BASE_URL}/tasks`, task)
        this.tasks.push(response.data)
        return response.data
      } catch (err: any) {
        this.error = err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async updateTask(id: string, updates: UpdateTaskInput) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.put(`${API_BASE_URL}/tasks/${id}`, updates)
        const index = this.tasks.findIndex(t => t.id === id)
        if (index !== -1) {
          this.tasks[index] = response.data
        }
        return response.data
      } catch (err: any) {
        this.error = err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async completeTask(id: string) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.patch(`${API_BASE_URL}/tasks/${id}/complete`)
        const index = this.tasks.findIndex(t => t.id === id)
        if (index !== -1) {
          this.tasks[index] = response.data
        }
        return response.data
      } catch (err: any) {
        this.error = err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async deleteTask(id: string) {
      this.loading = true
      this.error = null
      try {
        await axios.delete(`${API_BASE_URL}/tasks/${id}`)
        this.tasks = this.tasks.filter(t => t.id !== id)
      } catch (err: any) {
        this.error = err.message
        throw err
      } finally {
        this.loading = false
      }
    }
  }
})