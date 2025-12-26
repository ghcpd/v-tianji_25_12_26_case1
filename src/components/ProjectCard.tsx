import { Project } from '../types'
import { formatDistanceToNow } from 'date-fns'
import './ProjectCard.css'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="project-card">
      <div className="project-card-header">
        <h3>{project.name}</h3>
        <span className={`status-badge status-${project.status.toLowerCase()}`}>
          {project.status}
        </span>
      </div>
      <p className="project-card-description">{project.description}</p>
      <div className="project-card-footer">
        <div className="project-card-meta">
          <span>{project.memberCount} members</span>
          <span>•</span>
          <span>{project.taskCount || 0} tasks</span>
        </div>
        <span className="project-card-date">
          {formatDistanceToNow(new Date(project.updatedAt), { addSuffix: true })}
        </span>
      </div>
    </div>
  )
}

