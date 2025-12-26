import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { fetchProject } from '../services/api'
import { Project } from '../types'
import TaskList from '../components/TaskList'
import './ProjectPage.css'

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>()
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'tasks'>('overview')

  useEffect(() => {
    if (id) {
      loadProject()
    }
  }, [id])

  const loadProject = async () => {
    setLoading(true)
    try {
      const data = await fetchProject(id!)
      setProject(data)
    } catch (error) {
      console.error('Failed to load project:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading-state">Loading project...</div>
  }

  if (!project) {
    return <div className="error-state">Project not found</div>
  }

  return (
    <div className="project-page">
      <div className="project-header">
        <div>
          <h1>{project.name}</h1>
          <p className="project-description">{project.description}</p>
        </div>
        <div className="project-meta">
          <span className="project-status">{project.status}</span>
          <span className="project-members">{project.memberCount} members</span>
        </div>
      </div>

      <div className="project-tabs">
        <button
          className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={`tab ${activeTab === 'tasks' ? 'active' : ''}`}
          onClick={() => setActiveTab('tasks')}
        >
          Tasks
        </button>
      </div>

      <div className="project-content">
        {activeTab === 'overview' && (
          <div className="overview-section">
            <div className="overview-stats">
              <div className="stat-card">
                <div className="stat-value">{project.taskCount || 0}</div>
                <div className="stat-label">Total Tasks</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{project.completedTasks || 0}</div>
                <div className="stat-label">Completed</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{project.discussionCount || 0}</div>
                <div className="stat-label">Discussions</div>
              </div>
            </div>
            <div className="recent-activity">
              <h3>Recent Activity</h3>
              <p className="text-muted">Activity feed will be displayed here</p>
            </div>
          </div>
        )}

        {activeTab === 'tasks' && <TaskList projectId={project.id} />}
      </div>
    </div>
  )
}

