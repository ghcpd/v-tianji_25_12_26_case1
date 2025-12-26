export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface Project {
  id: string
  name: string
  description: string
  status: 'active' | 'archived' | 'pending'
  memberCount: number
  taskCount?: number
  completedTasks?: number
  discussionCount?: number
  createdAt: string
  updatedAt: string
}

export interface Task {
  id: string
  title: string
  description?: string
  status: 'todo' | 'in-progress' | 'done'
  priority: 'high' | 'medium' | 'low'
  assignee?: User
  dueDate?: string
  projectId: string
  createdAt: string
}


