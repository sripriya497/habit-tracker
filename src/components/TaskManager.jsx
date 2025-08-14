import { useState } from 'react'
import { X, Plus, Trash2, Edit2 } from 'lucide-react'

const TaskManager = ({ onClose, onAddTask, tasks, setTasks }) => {
  const [newTaskName, setNewTaskName] = useState('')
  const [selectedColor, setSelectedColor] = useState('#4f46e5')
  const [editingTask, setEditingTask] = useState(null)
  const [editName, setEditName] = useState('')

  // Curated color palette
  const colors = [
    '#4f46e5', // indigo
    '#059669', // emerald  
    '#dc2626', // red
    '#f59e0b', // amber
    '#7c3aed', // violet
    '#0891b2', // cyan
    '#be123c', // rose
    '#65a30d', // lime
    '#9333ea', // purple
    '#0d9488', // teal
    '#ea580c', // orange
    '#1d4ed8', // blue
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (newTaskName.trim()) {
      onAddTask(newTaskName.trim(), selectedColor)
      setNewTaskName('')
      setSelectedColor('#4f46e5')
    }
  }

  const handleDeleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task? All progress data will be lost.')) {
      setTasks(tasks.filter(task => task.id !== taskId))
    }
  }

  const handleEditTask = (task) => {
    setEditingTask(task.id)
    setEditName(task.name)
  }

  const handleSaveEdit = (taskId) => {
    if (editName.trim()) {
      setTasks(tasks.map(task => 
        task.id === taskId 
          ? { ...task, name: editName.trim() }
          : task
      ))
      setEditingTask(null)
      setEditName('')
    }
  }

  const handleCancelEdit = () => {
    setEditingTask(null)
    setEditName('')
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Manage Tasks</h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {/* Add New Task Form */}
          <form onSubmit={handleSubmit} className="mb-8">
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Task Name
              </label>
              <input
                type="text"
                value={newTaskName}
                onChange={(e) => setNewTaskName(e.target.value)}
                placeholder="e.g., Exercise, Reading, Meditation"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                required
              />
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Choose Color
              </label>
              <div className="grid grid-cols-6 gap-2">
                {colors.map(color => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-lg border-2 transition-all hover:scale-105 ${
                      selectedColor === color 
                        ? 'border-gray-900 scale-105' 
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              <Plus className="h-4 w-4" />
              <span>Add Task</span>
            </button>
          </form>

          {/* Existing Tasks */}
          {tasks.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Tasks</h3>
              <div className="space-y-3">
                {tasks.map(task => (
                  <div key={task.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center space-x-3 flex-1">
                      <div 
                        className="w-4 h-4 rounded-full border border-gray-300"
                        style={{ backgroundColor: task.color }}
                      />
                      {editingTask === task.id ? (
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') handleSaveEdit(task.id)
                            if (e.key === 'Escape') handleCancelEdit()
                          }}
                          autoFocus
                        />
                      ) : (
                        <span className="text-sm font-medium text-gray-900 flex-1">{task.name}</span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {editingTask === task.id ? (
                        <>
                          <button
                            onClick={() => handleSaveEdit(task.id)}
                            className="p-1 text-green-600 hover:text-green-800 hover:bg-green-100 rounded transition-colors"
                          >
                            ✓
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded transition-colors"
                          >
                            ✕
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => handleEditTask(task)}
                            className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded transition-colors"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteTask(task.id)}
                            className="p-1 text-red-400 hover:text-red-600 hover:bg-red-100 rounded transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tips */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-blue-900 mb-2">💡 Quick Tips</h4>
              <ul className="text-xs text-blue-800 space-y-1">
                <li>• Click squares multiple times to increase intensity (0-4 levels)</li>
                <li>• Today's square is highlighted with a dark border</li>
                <li>• Your progress is automatically saved</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TaskManager 