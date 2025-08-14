import { useState, useEffect } from 'react'
import { Plus, Target, Edit2, Trash2, X, Download, Upload } from 'lucide-react'

function App() {
  const [taskName, setTaskName] = useState('')
  const [taskGoal, setTaskGoal] = useState('')
  const [goalLevels, setGoalLevels] = useState([
    { level: 0, description: 'No progress', color: '#ef4444' },
    { level: 1, description: 'Some progress', color: '#f97316' },
    { level: 2, description: 'Goal achieved', color: '#22c55e' }
  ])
  const [formGoalLevels, setFormGoalLevels] = useState([
    { level: 0, description: 'No progress', color: '#ef4444' },
    { level: 1, description: 'Some progress', color: '#f97316' },
    { level: 2, description: 'Goal achieved', color: '#22c55e' }
  ])
  const [tasks, setTasks] = useState([])
  const [selectedTask, setSelectedTask] = useState(null)
  const [taskData, setTaskData] = useState({})
  const [selectedLevel, setSelectedLevel] = useState(0)
  const [currentYear] = useState(new Date().getFullYear())
  const [hoveredCell, setHoveredCell] = useState(null)
  const [showTaskForm, setShowTaskForm] = useState(false)
  const [lastSaved, setLastSaved] = useState(null)

  // Load data from localStorage with multiple fallbacks
  useEffect(() => {
    // Load data from localStorage
    
    const savedTasks = localStorage.getItem('habit-tasks')
    const savedTaskData = localStorage.getItem('habit-task-data')
    
    // Also check alternative keys in case of conflicts
    const altTasks = localStorage.getItem('tasks') || localStorage.getItem('habits')
    
    // Check for saved data in multiple locations
    
    let tasksToLoad = savedTasks || altTasks
    
    if (tasksToLoad) {
      try {
        const parsedTasks = JSON.parse(tasksToLoad)
        if (Array.isArray(parsedTasks) && parsedTasks.length > 0) {
          setTasks(parsedTasks)
          setSelectedTask(parsedTasks[0].id)
          if (parsedTasks[0].goalLevels) {
            setGoalLevels(parsedTasks[0].goalLevels)
          }
          
          // Save to both keys for redundancy
          localStorage.setItem('habit-tasks', JSON.stringify(parsedTasks))
          localStorage.setItem('tasks-backup', JSON.stringify(parsedTasks))
        }
      } catch (error) {
        console.error('Error loading saved tasks:', error)
      }
    }
    
    // Load progress data with fallbacks
    const progressBackup = localStorage.getItem('progress-backup')
    const progressToLoad = savedTaskData || progressBackup
    
    // Load progress data from multiple sources
    
    if (progressToLoad) {
      try {
        const parsedData = JSON.parse(progressToLoad)
        setTaskData(parsedData)
        
        // Save to both keys for redundancy
        localStorage.setItem('habit-task-data', JSON.stringify(parsedData))
        localStorage.setItem('progress-backup', JSON.stringify(parsedData))
        
      } catch (error) {
        console.error('Error loading saved progress data:', error)
      }
    }
  }, [])

  // Save data to localStorage with error handling and redundancy
  useEffect(() => {
    if (tasks.length === 0) return
    
    try {
      const dataToSave = JSON.stringify(tasks)
      
      // Save to multiple keys for redundancy
      localStorage.setItem('habit-tasks', dataToSave)
      localStorage.setItem('tasks-backup', dataToSave)
      localStorage.setItem('habits-' + new Date().getTime(), dataToSave) // timestamped backup
      
      // Clean up old timestamped backups (keep only last 3)
      const allKeys = Object.keys(localStorage)
      const timestampedKeys = allKeys.filter(key => key.startsWith('habits-')).sort()
      if (timestampedKeys.length > 3) {
        timestampedKeys.slice(0, -3).forEach(key => localStorage.removeItem(key))
      }
      
      setLastSaved(new Date())
      
    } catch (error) {
      console.error('❌ Failed to save habits:', error)
      
      // Try fallback storage
      try {
        sessionStorage.setItem('habit-tasks-fallback', JSON.stringify(tasks))
      } catch (fallbackError) {
        console.error('Fallback save failed:', fallbackError)
      }
    }
  }, [tasks])

  useEffect(() => {
    if (Object.keys(taskData).length === 0) return
    
    try {
      const dataToSave = JSON.stringify(taskData)
      
      // Save progress data to multiple keys
      localStorage.setItem('habit-task-data', dataToSave)
      localStorage.setItem('progress-backup', dataToSave)
      localStorage.setItem('progress-' + new Date().getTime(), dataToSave)
      
      // Clean up old progress backups (keep only last 3)
      const allKeys = Object.keys(localStorage)
      const progressKeys = allKeys.filter(key => key.startsWith('progress-')).sort()
      if (progressKeys.length > 3) {
        progressKeys.slice(0, -3).forEach(key => localStorage.removeItem(key))
      }
      
      setLastSaved(new Date())
      
    } catch (error) {
      console.error('❌ Failed to save progress data:', error)
    }
  }, [taskData])

  const handleCreateTask = () => {
    if (taskName.trim()) {
      const newTask = {
        id: Date.now().toString(),
        name: taskName.trim(),
        goal: taskGoal.trim() || 'Track daily progress',
        goalLevels: [...formGoalLevels],
        createdAt: new Date().toISOString()
      }
      setTasks(prev => [...prev, newTask])
      setSelectedTask(newTask.id)
      setGoalLevels([...formGoalLevels])
      setTaskName('')
      setTaskGoal('')
      setFormGoalLevels([
        { level: 0, description: 'No progress', color: '#ef4444' },
        { level: 1, description: 'Some progress', color: '#f97316' },
        { level: 2, description: 'Goal achieved', color: '#22c55e' }
      ])
      setShowTaskForm(false)
    }
  }

  const exportData = () => {
    const data = {
      habits: tasks,
      progressData: taskData,
      exportDate: new Date().toISOString()
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `habit-tracker-backup-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const importData = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result)
          if (data.habits && data.progressData) {
            setTasks(data.habits)
            setTaskData(data.progressData)
            if (data.habits.length > 0) {
              setSelectedTask(data.habits[0].id)
              setGoalLevels(data.habits[0].goalLevels || goalLevels)
            }
            alert('Data imported successfully!')
          } else {
            alert('Invalid backup file format')
          }
        } catch (error) {
          alert('Error importing data: ' + error.message)
        }
      }
      reader.readAsText(file)
    }
  }

  const handleDeleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task? All progress will be lost.')) {
      const updatedTasks = tasks.filter(task => task.id !== taskId)
      
      // Remove ALL progress data for the deleted task
      const updatedTaskData = { ...taskData }
      Object.keys(updatedTaskData).forEach(dateKey => {
        if (updatedTaskData[dateKey] && updatedTaskData[dateKey][taskId]) {
          delete updatedTaskData[dateKey][taskId]
        }
        // If this date has no remaining task data, remove the entire date entry
        if (updatedTaskData[dateKey] && Object.keys(updatedTaskData[dateKey]).length === 0) {
          delete updatedTaskData[dateKey]
        }
      })
      
      // Update state
      setTasks(updatedTasks)
      setTaskData(updatedTaskData)
      
      // IMMEDIATELY update ALL localStorage keys
      try {
        const tasksJson = JSON.stringify(updatedTasks)
        const progressJson = JSON.stringify(updatedTaskData)
        
        // Update all task storage keys
        localStorage.setItem('habit-tasks', tasksJson)
        localStorage.setItem('tasks-backup', tasksJson)
        
        // Update all progress storage keys
        localStorage.setItem('habit-task-data', progressJson)
        localStorage.setItem('progress-backup', progressJson)
        
        // Clean up timestamped backups if tasks are empty
        if (updatedTasks.length === 0) {
          const allKeys = Object.keys(localStorage)
          const habitKeys = allKeys.filter(key => key.startsWith('habits-') || key.startsWith('progress-'))
          habitKeys.forEach(key => localStorage.removeItem(key))
          console.log('🧹 Cleaned up all timestamped backups')
        }
        
        console.log(`🗑️ Deleted task ${taskId} and synced all storage`)
        console.log(`📊 Remaining tasks: ${updatedTasks.length}`)
        console.log(`📊 Remaining progress entries: ${Object.keys(updatedTaskData).length}`)
        
      } catch (error) {
        console.error('❌ Failed to sync storage after deletion:', error)
      }
      
      // Select another task if available
      if (updatedTasks.length > 0) {
        const nextTask = updatedTasks[0]
        setSelectedTask(nextTask.id)
        setGoalLevels(nextTask.goalLevels || goalLevels)
      } else {
        setSelectedTask(null)
        setGoalLevels([
          { level: 0, description: 'No progress', color: '#ef4444' },
          { level: 1, description: 'Some progress', color: '#f97316' },
          { level: 2, description: 'Goal achieved', color: '#22c55e' }
        ])
      }
    }
  }

  const updateTaskData = (month, day, level) => {
    const key = `${currentYear}-${month}-${day}`
    setTaskData(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        [selectedTask]: level
      }
    }))
  }

  const getTaskValue = (month, day, taskId = selectedTask) => {
    const key = `${currentYear}-${month}-${day}`
    const level = taskData[key]?.[taskId] ?? null
    if (level === null) return '#ebedf0'
    
    const currentTaskObj = tasks.find(t => t.id === taskId)
    const levels = currentTaskObj?.goalLevels || goalLevels
    return levels.find(l => l.level === level)?.color || '#ebedf0'
  }

  const getTaskLevel = (month, day, taskId = selectedTask) => {
    const key = `${currentYear}-${month}-${day}`
    return taskData[key]?.[taskId] ?? null
  }

  const updateGoalLevel = (index, field, value) => {
    const newLevels = [...formGoalLevels]
    newLevels[index] = { ...newLevels[index], [field]: value }
    setFormGoalLevels(newLevels)
  }

  // Month names
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ]

  // Days in each month
  const getDaysInMonth = (month, year) => {
    return new Date(year, month, 0).getDate()
  }

  // Check if day is valid for the month
  const isValidDay = (month, day) => {
    const daysInMonth = getDaysInMonth(month + 1, currentYear)
    return day <= daysInMonth
  }

  // Handle cell click
  const handleCellClick = (month, day) => {
    if (!isValidDay(month, day) || !selectedTask) return
    updateTaskData(month + 1, day, selectedLevel)
  }

  // Get today's date for highlighting
  const today = new Date()
  const isToday = (month, day) => {
    return today.getFullYear() === currentYear && 
           today.getMonth() === month && 
           today.getDate() === day
  }

  const currentTaskObj = tasks.find(t => t.id === selectedTask)
  const currentGoalLevels = currentTaskObj?.goalLevels || goalLevels

  // Debug: console.log('App render - tasks:', tasks.length, 'showTaskForm:', showTaskForm)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Habit Tracker</h1>
          <p className="text-gray-600">Track your daily progress with goal-based color coding</p>
          {lastSaved && (
            <p className="text-xs text-green-600 mt-2">
              ✅ Last saved: {lastSaved.toLocaleTimeString()}
            </p>
          )}
          <div className="flex space-x-2 mt-1">
            <button
              onClick={() => {
                const saved = localStorage.getItem('habit-tasks')
                const backup = localStorage.getItem('tasks-backup')
                const progressData = localStorage.getItem('habit-task-data')
                const progressBackup = localStorage.getItem('progress-backup')
                const allKeys = Object.keys(localStorage)
                const habitKeys = allKeys.filter(key => key.includes('habit') || key.includes('task') || key.includes('progress'))
                
                console.log('🔍 Complete Storage Debug Report:')
                console.log('📦 TASKS:')
                console.log('  - habit-tasks:', saved)
                console.log('  - tasks-backup:', backup)
                console.log('📊 PROGRESS:')
                console.log('  - habit-task-data:', progressData)
                console.log('  - progress-backup:', progressBackup)
                console.log('🗝️ All habit-related keys:', habitKeys)
                console.log('🗝️ All localStorage keys:', allKeys)
                
                const taskCount = saved ? JSON.parse(saved).length : 0
                const backupCount = backup ? JSON.parse(backup).length : 0
                const progressCount = progressData ? Object.keys(JSON.parse(progressData)).length : 0
                const progressBackupCount = progressBackup ? Object.keys(JSON.parse(progressBackup)).length : 0
                
                alert(`Storage Report:\n- Tasks: ${taskCount} habits\n- Task Backup: ${backupCount} habits\n- Progress: ${progressCount} dates\n- Progress Backup: ${progressBackupCount} dates\n- Total Keys: ${habitKeys.length}\n\nCheck console for details`)
              }}
              className="text-xs text-blue-600 underline"
            >
              Debug Storage
            </button>
            <button
              onClick={() => {
                if (confirm('Clear ALL data? This cannot be undone!')) {
                  // Clear all habit-related localStorage keys
                  const allKeys = Object.keys(localStorage)
                  const habitKeys = allKeys.filter(key => 
                    key.includes('habit') || 
                    key.includes('task') || 
                    key.includes('progress') ||
                    key.startsWith('habits-') ||
                    key.startsWith('progress-')
                  )
                  habitKeys.forEach(key => localStorage.removeItem(key))
                  
                  // Reset state
                  setTasks([])
                  setTaskData({})
                  setSelectedTask(null)
                  setLastSaved(null)
                  
                  console.log('🧹 Cleared all storage and reset state')
                  alert('All data cleared!')
                  window.location.reload()
                }
              }}
              className="text-xs text-red-600 underline"
            >
              Clear All
            </button>
          </div>
        </div>

        {tasks.length === 0 ? (
          /* No Tasks State */
          <div className="bg-white rounded-lg shadow border p-8 text-center max-w-md mx-auto">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="h-8 w-8 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Start Tracking Your Habits</h2>
            <p className="text-gray-600 mb-6">Create your first habit with goal levels and start building consistency</p>
            <button
              onClick={() => {
                setShowTaskForm(true)
                setFormGoalLevels([
                  { level: 0, description: 'No progress', color: '#ef4444' },
                  { level: 1, description: 'Some progress', color: '#f97316' },
                  { level: 2, description: 'Goal achieved', color: '#22c55e' }
                ])
              }}
              className="flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mx-auto"
            >
              <Plus className="h-4 w-4" />
              <span>Create First Habit</span>
            </button>
          </div>
        ) : (
          /* Main Interface */
          <div className="space-y-6">
            {/* Task Management Bar */}
            <div className="bg-white rounded-lg shadow border p-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Your Habits ({tasks.length})</h2>
                <div className="flex space-x-2">
                  <button
                    onClick={exportData}
                    className="flex items-center space-x-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    title="Export backup"
                  >
                    <Download className="h-4 w-4" />
                    <span className="hidden sm:inline">Backup</span>
                  </button>
                  <label className="flex items-center space-x-2 px-3 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors cursor-pointer" title="Import backup">
                    <Upload className="h-4 w-4" />
                    <span className="hidden sm:inline">Restore</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={importData}
                      className="hidden"
                    />
                  </label>
                  <button
                    onClick={() => {
                      setTaskName('')
                      setTaskGoal('')
                      setShowTaskForm(true)
                      setFormGoalLevels([
                        { level: 0, description: 'No progress', color: '#ef4444' },
                        { level: 1, description: 'Some progress', color: '#f97316' },
                        { level: 2, description: 'Goal achieved', color: '#22c55e' }
                      ])
                    }}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Habit</span>
                  </button>
                </div>
              </div>

              {/* Task List */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tasks.map(task => (
                  <div
                    key={task.id}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedTask === task.id
                        ? 'border-gray-800 bg-gray-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => {
                      setSelectedTask(task.id)
                      setGoalLevels(task.goalLevels || goalLevels)
                      setSelectedLevel(0)
                    }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{task.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{task.goal}</p>
                        <div className="flex space-x-1">
                          {(task.goalLevels || goalLevels).map(level => (
                            <div
                              key={level.level}
                              className="w-3 h-3 rounded border border-gray-300"
                              style={{ backgroundColor: level.color }}
                              title={level.description}
                            />
                          ))}
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDeleteTask(task.id)
                        }}
                        className="text-red-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Task Grid */}
            {currentTaskObj && (
              <div className="flex gap-6">
                {/* Progress Level Selector */}
                <div className="bg-white rounded-lg shadow border p-4 w-64">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Progress Level</h3>
                  
                  <div className="space-y-2">
                    {currentGoalLevels.map(level => (
                      <button
                        key={level.level}
                        onClick={() => setSelectedLevel(level.level)}
                        className={`w-full flex items-center space-x-3 p-3 rounded border transition-all ${
                          selectedLevel === level.level
                            ? 'border-gray-600 bg-gray-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div
                          className="w-6 h-6 rounded border-2 border-gray-300"
                          style={{ backgroundColor: level.color }}
                        />
                        <div className="text-left">
                          <div className="font-medium text-gray-900">{level.description}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grid */}
                <div className="bg-white rounded-lg shadow border p-6 flex-1">
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">{currentTaskObj.name}</h3>
                    <p className="text-gray-600 mb-4">Goal: {currentTaskObj.goal}</p>
                    <p className="text-sm text-gray-500">Click squares to mark progress • Year {currentYear}</p>
                  </div>

                  <div className="overflow-x-auto">
                    <div className="inline-block bg-white border border-gray-300 rounded p-3">
                      <table className="border-collapse">
                        <thead>
                          <tr>
                            <th className="w-8 text-xs text-gray-600 text-right pr-2">Day</th>
                            {months.map((month) => (
                              <th key={month} className="w-6 text-xs text-gray-600 text-center font-medium">
                                {month.slice(0, 3)}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {Array.from({ length: 31 }, (_, dayIndex) => {
                            const day = dayIndex + 1
                            return (
                              <tr key={day}>
                                <td className="w-8 text-xs text-gray-600 text-right pr-2 font-medium">
                                  {day}
                                </td>
                                
                                {months.map((month, monthIndex) => {
                                  const valid = isValidDay(monthIndex, day)
                                  const todayCell = isToday(monthIndex, day)
                                  const cellColor = getTaskValue(monthIndex + 1, day)
                                  const cellLevel = getTaskLevel(monthIndex + 1, day)
                                  
                                  return (
                                    <td key={`${monthIndex}-${day}`} className="p-1">
                                      <div
                                        className={`w-4 h-4 border border-gray-400 cursor-pointer transition-all duration-200 ${
                                          valid
                                            ? todayCell
                                              ? 'border-blue-600 border-2'
                                              : 'hover:border-gray-600 hover:scale-110'
                                            : 'cursor-not-allowed opacity-30'
                                        }`}
                                        style={{
                                          backgroundColor: valid ? cellColor : '#f3f4f6',
                                          minWidth: '16px',
                                          minHeight: '16px'
                                        }}
                                        onClick={() => valid && handleCellClick(monthIndex, day)}
                                        onMouseEnter={() => valid && setHoveredCell({ month: monthIndex, day, level: cellLevel })}
                                        onMouseLeave={() => setHoveredCell(null)}
                                        title={
                                          valid 
                                            ? `${month} ${day}, ${currentYear} - ${currentTaskObj.name}${cellLevel !== null ? ': ' + currentGoalLevels.find(l => l.level === cellLevel)?.description : ''}`
                                            : ''
                                        }
                                      />
                                    </td>
                                  )
                                })}
                              </tr>
                            )
                          })}
                        </tbody>
                      </table>

                      {/* Legend */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center space-x-4">
                          <span className="text-xs text-gray-600">Progress:</span>
                          <div className="flex items-center space-x-2">
                            {currentGoalLevels.map(level => (
                              <div key={level.level} className="flex items-center space-x-1">
                                <div
                                  className="w-3 h-3 border border-gray-300"
                                  style={{ backgroundColor: level.color }}
                                />
                                <span className="text-xs text-gray-600">{level.description}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Hover tooltip */}
                  {hoveredCell && (
                    <div className="mt-4 p-2 bg-gray-900 text-white rounded text-xs inline-block">
                      <div className="font-medium">
                        {months[hoveredCell.month]} {hoveredCell.day}, {currentYear}
                      </div>
                      <div className="text-gray-300">
                        {currentTaskObj.name}
                      </div>
                      {hoveredCell.level !== null && (
                        <div className="text-blue-300">
                          {currentGoalLevels.find(l => l.level === hoveredCell.level)?.description}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Task Creation Form Modal */}
        {showTaskForm && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}>
            <div style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              padding: '24px',
              width: '90%',
              maxWidth: '600px',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
            }}>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Create New Habit</h2>
                <button
                  onClick={() => setShowTaskForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Habit Name *
                    </label>
                    <input
                      type="text"
                      value={taskName}
                      onChange={(e) => setTaskName(e.target.value)}
                      placeholder="e.g., Reading, Exercise, Meditation"
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Goal Description
                    </label>
                    <input
                      type="text"
                      value={taskGoal}
                      onChange={(e) => setTaskGoal(e.target.value)}
                      placeholder="e.g., Read 10 pages daily"
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

      <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Progress Levels
                  </label>
                                     <div className="space-y-3">
                     {formGoalLevels.map((level, index) => (
                       <div key={level.level} className="flex items-center space-x-3 p-3 border border-gray-200 rounded">
                         <input
                           type="color"
                           value={level.color}
                           onChange={(e) => updateGoalLevel(index, 'color', e.target.value)}
                           className="w-8 h-8 border border-gray-300 rounded cursor-pointer"
                         />
                         <input
                           type="text"
                           value={level.description}
                           onChange={(e) => updateGoalLevel(index, 'description', e.target.value)}
                           placeholder="e.g., No reading, Read 5 pages, Read 10+ pages"
                           className="flex-1 px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                         />
                       </div>
                     ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Example: 0 pages (red) → 5 pages (orange) → 10+ pages (green)
                  </p>
      </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => setShowTaskForm(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateTask}
                    disabled={!taskName.trim()}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                  >
                    Create Habit
        </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
