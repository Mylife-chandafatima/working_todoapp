'use client';

import { useState } from 'react';
import { 
  Folder, 
  Plus, 
  MoreHorizontal, 
  Calendar, 
  CheckCircle, 
  Users, 
  BarChart3,
  Edit,
  Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface Project {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'in-progress' | 'review' | 'completed';
  startDate: string;
  endDate: string;
  progress: number;
  teamMembers: number;
  tasksCompleted: number;
  totalTasks: number;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: '1',
      name: 'Website Redesign',
      description: 'Complete redesign of company website with modern UI',
      status: 'in-progress',
      startDate: '2025-01-01',
      endDate: '2025-03-31',
      progress: 65,
      teamMembers: 5,
      tasksCompleted: 12,
      totalTasks: 18,
    },
    {
      id: '2',
      name: 'Mobile App Launch',
      description: 'Development and launch of new mobile application',
      status: 'planning',
      startDate: '2025-02-15',
      endDate: '2025-06-30',
      progress: 10,
      teamMembers: 8,
      tasksCompleted: 3,
      totalTasks: 30,
    },
    {
      id: '3',
      name: 'Marketing Campaign',
      description: 'Q1 marketing campaign for new product line',
      status: 'completed',
      startDate: '2024-11-01',
      endDate: '2024-12-31',
      progress: 100,
      teamMembers: 4,
      tasksCompleted: 25,
      totalTasks: 25,
    },
    {
      id: '4',
      name: 'Data Migration',
      description: 'Migrate legacy systems to new cloud infrastructure',
      status: 'review',
      startDate: '2024-10-15',
      endDate: '2025-01-15',
      progress: 95,
      teamMembers: 6,
      tasksCompleted: 42,
      totalTasks: 44,
    },
  ]);

  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    startDate: '',
    endDate: '',
  });

  const [showForm, setShowForm] = useState(false);

  const addProject = () => {
    if (!newProject.name.trim()) return;
    
    const project: Project = {
      id: Date.now().toString(),
      name: newProject.name,
      description: newProject.description,
      status: 'planning',
      startDate: newProject.startDate,
      endDate: newProject.endDate,
      progress: 0,
      teamMembers: 1,
      tasksCompleted: 0,
      totalTasks: 0,
    };
    
    setProjects([project, ...projects]);
    setNewProject({ name: '', description: '', startDate: '', endDate: '' });
    setShowForm(false);
  };

  const deleteProject = (id: string) => {
    setProjects(projects.filter(project => project.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'review': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300';
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-2">Projects</h1>
          <p className="text-slate-600 dark:text-slate-400">Manage and track your projects</p>
        </div>

        <div className="flex justify-between items-center mb-8">
          <div className="relative w-full max-w-md">
            <input
              type="text"
              placeholder="Search projects..."
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white"
            />
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </div>
          <Button 
            onClick={() => setShowForm(!showForm)}
            className="bg-gradient-to-r from-purple-400 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white shadow-lg flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>

        {showForm && (
          <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg p-6 mb-8 border border-slate-200 dark:border-zinc-800">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Create New Project</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Project Name</label>
                <input
                  type="text"
                  value={newProject.name}
                  onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white"
                  placeholder="Enter project name..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
                <input
                  type="text"
                  value={newProject.description}
                  onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white"
                  placeholder="Enter project description..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Start Date</label>
                <input
                  type="date"
                  value={newProject.startDate}
                  onChange={(e) => setNewProject({...newProject, startDate: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">End Date</label>
                <input
                  type="date"
                  value={newProject.endDate}
                  onChange={(e) => setNewProject({...newProject, endDate: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white"
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end space-x-2">
              <Button 
                onClick={() => setShowForm(false)}
                variant="outline"
                className="border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-slate-300"
              >
                Cancel
              </Button>
              <Button 
                onClick={addProject}
                className="bg-gradient-to-r from-purple-400 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white"
              >
                Create Project
              </Button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg overflow-hidden border border-slate-200 dark:border-zinc-800 hover:shadow-xl transition-shadow"
            >
              <div className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center mb-2">
                      <Folder className="w-5 h-5 text-purple-500 dark:text-purple-400 mr-2" />
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{project.name}</h3>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{project.description}</p>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-500 dark:text-slate-400">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(project.status)}`}>
                    {project.status.replace('-', ' ')}
                  </span>
                  <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {new Date(project.startDate).toLocaleDateString()} - {new Date(project.endDate).toLocaleDateString()}
                  </span>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600 dark:text-slate-400">Progress</span>
                    <span className="font-medium text-slate-900 dark:text-white">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-zinc-800 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-purple-400 to-purple-500 h-2 rounded-full" 
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-zinc-800">
                  <div className="text-center">
                    <div className="flex items-center justify-center text-slate-500 dark:text-slate-400 mb-1">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      <span className="text-xs">Tasks</span>
                    </div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      {project.tasksCompleted}/{project.totalTasks}
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center text-slate-500 dark:text-slate-400 mb-1">
                      <Users className="w-4 h-4 mr-1" />
                      <span className="text-xs">Team</span>
                    </div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{project.teamMembers}</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center text-slate-500 dark:text-slate-400 mb-1">
                      <BarChart3 className="w-4 h-4 mr-1" />
                      <span className="text-xs">Efficiency</span>
                    </div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      {project.totalTasks > 0 ? Math.round((project.tasksCompleted / project.totalTasks) * 100) : 0}%
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-zinc-800/50 px-6 py-3 flex justify-end space-x-2 border-t border-slate-200 dark:border-zinc-800">
                <button className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-600 dark:text-slate-400">
                  <Edit className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => deleteProject(project.id)}
                  className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}