import axios from 'axios'
import { Project, Task } from '../types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for authentication
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('auth_token')
      // Could redirect to login page here
    }
    return Promise.reject(error)
  }
)

export const fetchProjects = async (
  filter?: 'all' | 'active' | 'archived'
): Promise<Project[]> => {
  const params = filter && filter !== 'all' ? { status: filter } : {}
  const response = await api.get('/projects', { params })
  return response.data
}

export const fetchProject = async (id: string): Promise<Project> => {
  const response = await api.get(`/projects/${id}`)
  return response.data
}

export const fetchTasks = async (
  projectId: string,
  filter?: 'all' | 'todo' | 'in-progress' | 'done'
): Promise<Task[]> => {
  const params: Record<string, string> = { projectId }
  if (filter && filter !== 'all') {
    params.status = filter
  }
  const response = await api.get('/tasks', { params })
  return response.data
}


// Additional API methods that could be implemented:
// - createProject, updateProject, deleteProject
// - createTask, updateTask, deleteTask
// - searchProjects

