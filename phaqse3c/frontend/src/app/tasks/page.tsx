'use client';

import { useState, useEffect } from 'react';
import { Plus, Check, Edit, Trash2, Calendar, Clock, Flag, Search, Filter, MoreVertical, Lock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAuthContext } from '@/contexts/AuthContext';
import AIChatbot from '@/components/AIChatbot';

interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

interface TaskAction {
  action: 'create' | 'update' | 'delete' | 'complete' | 'search' | 'filter';
  title?: string;
  priority?: 'Low' | 'Medium' | 'High';
  dueDate?: string | null;
  description?: string;
  query?: string;
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [newTask, setNewTask] = useState({ title: '', description: '', priority: 'medium' as 'low' | 'medium' | 'high', dueDate: '' });
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'completed'>('all');

  const { user, isLoading: authLoading } = useAuthContext();

  // Fetch tasks from the backend API
  useEffect(() => {
    if (!user?.id) return;

    const fetchTasks = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:8000/api/${user.id}/tasks`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
            'Content-Type': 'application/json',
          },
        });

        if (response.ok) {
          const data = await response.json();
          setTasks(data.data || []);
        } else {
          console.error('Failed to fetch tasks:', response.statusText);
        }
      } catch (error) {
        console.error('Error fetching tasks:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [user?.id]);

  // Handle task actions from AI chatbot
  const handleTaskAction = async (action: TaskAction) => {
    switch (action.action) {
      case 'create':
        setNewTask({
          title: action.title || '',
          description: action.description || '',
          priority: (action.priority?.toLowerCase() as 'low' | 'medium' | 'high') || 'medium',
          dueDate: action.dueDate || ''
        });
        await addTask();
        break;
      case 'complete':
        if (action.title) {
          const taskToComplete = tasks.find(t =>
            t.title.toLowerCase().includes(action.title!.toLowerCase())
          );
          if (taskToComplete) {
            await toggleTaskCompletion(taskToComplete.id);
          }
        }
        break;
      case 'delete':
        if (action.title) {
          const taskToDelete = tasks.find(t =>
            t.title.toLowerCase().includes(action.title!.toLowerCase())
          );
          if (taskToDelete) {
            await deleteTask(taskToDelete.id);
          }
        }
        break;
      case 'search':
        if (action.query) {
          setSearchTerm(action.query);
        }
        break;
      case 'update':
        // For updates, we need to find the task and potentially enter edit mode
        if (action.title) {
          const taskToEdit = tasks.find(t =>
            t.title.toLowerCase().includes(action.title!.toLowerCase())
          );
          if (taskToEdit) {
            setEditingTask({
              ...taskToEdit,
              priority: action.priority?.toLowerCase() as 'low' | 'medium' | 'high' || taskToEdit.priority,
              dueDate: action.dueDate || taskToEdit.dueDate,
              description: action.description || taskToEdit.description
            });
          }
        }
        break;
      default:
        console.warn('Unknown action:', action);
    }
  };

  // Refresh tasks after any action
  const refreshTasks = async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const response = await fetch(`http://localhost:8000/api/${user.id}/tasks`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setTasks(data.data || []);
      } else {
        console.error('Failed to fetch tasks:', response.statusText);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async () => {
    if (!newTask.title.trim() || !user?.id) return;

    try {
      const response = await fetch(`http://localhost:8000/api/${user.id}/tasks`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: newTask.title,
          description: newTask.description,
          priority: newTask.priority,
          due_date: newTask.dueDate ? new Date(newTask.dueDate).toISOString() : null,
        }),
      });

      if (response.ok) {
        const newTaskData = await response.json();
        // Update the tasks list with the new task
        setTasks([newTaskData, ...tasks]);
        setNewTask({ title: '', description: '', priority: 'medium', dueDate: '' });

        // Optionally, refresh the entire task list to ensure consistency
        await refreshTasks();
      } else {
        const errorData = await response.json();
        console.error('Failed to add task:', errorData);
        alert(`Failed to add task: ${errorData.detail || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error adding task:', error);
      alert('Network error. Please try again.');
    }
  };

  const updateTask = async () => {
    if (!editingTask || !editingTask.title.trim() || !user?.id) return;

    try {
      const response = await fetch(`http://localhost:8000/api/${user.id}/tasks/${editingTask.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: editingTask.title,
          description: editingTask.description,
          priority: editingTask.priority,
          due_date: editingTask.dueDate || null,
        }),
      });

      if (response.ok) {
        const updatedTask = await response.json();
        setTasks(tasks.map(task =>
          task.id === editingTask.id ? updatedTask : task
        ));
        setEditingTask(null);
      } else {
        const errorData = await response.json();
        console.error('Failed to update task:', errorData);
        alert(`Failed to update task: ${errorData.detail || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error updating task:', error);
      alert('Network error. Please try again.');
    }
  };

  const deleteTask = async (id: string) => {
    if (!user?.id) return;

    try {
      const response = await fetch(`http://localhost:8000/api/${user.id}/tasks/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
        },
      });

      if (response.ok) {
        setTasks(tasks.filter(task => task.id !== id));
      } else {
        const errorData = await response.json();
        console.error('Failed to delete task:', errorData);
        alert(`Failed to delete task: ${errorData.detail || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error deleting task:', error);
      alert('Network error. Please try again.');
    }
  };

  const toggleTaskCompletion = async (id: string) => {
    if (!user?.id) return;

    try {
      const taskToUpdate = tasks.find(task => task.id === id);
      if (!taskToUpdate) return;

      const response = await fetch(`http://localhost:8000/api/${user.id}/tasks/${id}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          completed: !taskToUpdate.completed,
        }),
      });

      if (response.ok) {
        const updatedTask = await response.json();
        setTasks(tasks.map(task =>
          task.id === id ? updatedTask : task
        ));
      } else {
        const errorData = await response.json();
        console.error('Failed to update task completion:', errorData);
        alert(`Failed to update task: ${errorData.detail || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error updating task completion:', error);
      alert('Network error. Please try again.');
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    const matchesStatus = filterStatus === 'all' ||
                         (filterStatus === 'active' && !task.completed) ||
                         (filterStatus === 'completed' && task.completed);

    return matchesSearch && matchesPriority && matchesStatus;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 p-4 sm:p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-2">Task Manager</h1>
          <p className="text-slate-600 dark:text-slate-400">Organize and track your tasks efficiently</p>
        </div>

        {/* Add Task Form */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg p-6 mb-8 border border-slate-200 dark:border-zinc-800">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Add New Task</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Task Title</label>
              <input
                type="text"
                value={newTask.title}
                onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white"
                placeholder="Enter task title..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Priority</label>
              <select
                value={newTask.priority}
                onChange={(e) => setNewTask({...newTask, priority: e.target.value as 'low' | 'medium' | 'high'})}
                className="w-full px-4 py-2 bg-slate-50 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Due Date (Optional)</label>
              <input
                type="date"
                value={newTask.dueDate}
                onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description (Optional)</label>
              <input
                type="text"
                value={newTask.description}
                onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white"
                placeholder="Enter task description..."
              />
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <Button
              onClick={addTask}
              className="bg-gradient-to-r from-purple-400 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white shadow-lg flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Task
            </Button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg p-6 mb-8 border border-slate-200 dark:border-zinc-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Search Tasks</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white"
                  placeholder="Search tasks..."
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Filter by Priority</label>
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value as any)}
                className="w-full px-4 py-2 bg-slate-50 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white"
              >
                <option value="all">All Priorities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Filter by Status</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="w-full px-4 py-2 bg-slate-50 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white"
              >
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            {filteredTasks.length} {filteredTasks.length === 1 ? 'Task' : 'Tasks'}
          </h2>

          {filteredTasks.length === 0 ? (
            <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg p-12 text-center border border-slate-200 dark:border-zinc-800">
              <div className="mx-auto w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mb-4">
                <Check className="w-8 h-8 text-purple-500 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">No tasks found</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                {searchTerm || filterPriority !== 'all' || filterStatus !== 'all'
                  ? 'Try adjusting your filters'
                  : 'Add your first task to get started'}
              </p>
              {!searchTerm && filterPriority === 'all' && filterStatus === 'all' && (
                <Button
                  onClick={() => document.querySelector('input')?.focus()}
                  className="bg-gradient-to-r from-purple-400 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white shadow-lg"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Task
                </Button>
              )}
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`bg-white dark:bg-zinc-900 rounded-2xl shadow-lg p-6 border ${
                  task.completed
                    ? 'border-green-200 dark:border-green-900/50 bg-green-50/30 dark:bg-green-900/10'
                    : 'border-slate-200 dark:border-zinc-800'
                }`}
              >
                {editingTask?.id === task.id ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={editingTask.title}
                      onChange={(e) => setEditingTask({...editingTask, title: e.target.value})}
                      className="w-full px-4 py-2 bg-slate-50 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white font-medium"
                    />
                    <textarea
                      value={editingTask.description}
                      onChange={(e) => setEditingTask({...editingTask, description: e.target.value})}
                      className="w-full px-4 py-2 bg-slate-50 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white"
                      rows={2}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <select
                        value={editingTask.priority}
                        onChange={(e) => setEditingTask({...editingTask, priority: e.target.value as 'low' | 'medium' | 'high'})}
                        className="px-4 py-2 bg-slate-50 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                      <input
                        type="date"
                        value={editingTask.dueDate || ''}
                        onChange={(e) => setEditingTask({...editingTask, dueDate: e.target.value})}
                        className="px-4 py-2 bg-slate-50 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white"
                      />
                    </div>
                    <div className="flex space-x-2 justify-end">
                      <Button
                        onClick={() => setEditingTask(null)}
                        variant="outline"
                        className="border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-slate-300"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={updateTask}
                        className="bg-gradient-to-r from-purple-400 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white"
                      >
                        Save Changes
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start">
                    <button
                      onClick={() => toggleTaskCompletion(task.id)}
                      className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center mr-4 mt-1 ${
                        task.completed
                          ? 'bg-green-500 border-green-500'
                          : 'border-slate-300 dark:border-zinc-700'
                      }`}
                    >
                      {task.completed && <Check className="w-4 h-4 text-white" />}
                    </button>
                    <div className="flex-grow">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h3 className={`text-lg font-semibold ${
                          task.completed
                            ? 'text-slate-500 dark:text-slate-500 line-through'
                            : 'text-slate-900 dark:text-white'
                        }`}>
                          {task.title}
                        </h3>
                        <div className="flex space-x-2">
                          <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(task.priority)}`}>
                            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                          </span>
                          {task.dueDate && (
                            <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 flex items-center">
                              <Calendar className="w-3 h-3 mr-1" />
                              {new Date(task.dueDate).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                      {task.description && (
                        <p className={`mt-2 text-slate-600 dark:text-slate-400 ${
                          task.completed ? 'line-through' : ''
                        }`}>
                          {task.description}
                        </p>
                      )}
                      <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          Created: {new Date(task.createdAt).toLocaleDateString()}
                        </span>
                        <span className="flex items-center">
                          <Edit className="w-4 h-4 mr-1" />
                          Updated: {new Date(task.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex space-x-2 ml-4">
                      <button
                        onClick={() => setEditingTask(task)}
                        className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-600 dark:text-slate-400"
                        aria-label="Edit task"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500"
                        aria-label="Delete task"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
      <AIChatbot onTaskAction={handleTaskAction} />
    </div>
  );
}