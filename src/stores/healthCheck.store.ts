import { defineStore } from 'pinia'
import axios from 'axios'

interface HealthCheckResponse {
  status: string
  service: string
  timestamp: string
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export const useHealthCheckStore = defineStore('healthCheck', {
  state: () => ({
    healthData: null as HealthCheckResponse | null,
    loading: false,
    error: null as string | null
  }),

  actions: {
    async fetchHealthCheck() {
      this.loading = true
      this.error = null
      try {
        const response = await axios.get(`${API_BASE_URL}/status`)
        this.healthData = response.data
      } catch (err: any) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    }
  }
})