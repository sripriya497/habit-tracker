import { useState } from 'react'

const TaskGrid = ({ task, year, selectedIntensity, getTaskValue, updateTaskData }) => {
  const [hoveredCell, setHoveredCell] = useState(null)

  // Month names
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ]

  // Days in each month (handle leap years)
  const getDaysInMonth = (month, year) => {
    return new Date(year, month, 0).getDate()
  }

  // Get color for a cell
  const getCellColor = (month, day) => {
    const value = getTaskValue(month, day, task.id)
    if (value === 0) return '#ebedf0'
    
    const hex = task.color
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    
    const alphas = [0, 0.25, 0.5, 0.75, 1]
    return `rgba(${r}, ${g}, ${b}, ${alphas[value]})`
  }

  // Handle cell click
  const handleCellClick = (month, day) => {
    const daysInMonth = getDaysInMonth(month + 1, year)
    if (day > daysInMonth) return // Don't allow clicking invalid days
    
    updateTaskData(month + 1, day, task.id, selectedIntensity)
  }

  // Check if day is valid for the month
  const isValidDay = (month, day) => {
    const daysInMonth = getDaysInMonth(month + 1, year)
    return day <= daysInMonth
  }

  // Get today's date for highlighting
  const today = new Date()
  const isToday = (month, day) => {
    return today.getFullYear() === year && 
           today.getMonth() === month && 
           today.getDate() === day
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-3">
          <div
            className="w-4 h-4 rounded-full"
            style={{ backgroundColor: task.color }}
          />
          <h2 className="text-2xl font-bold text-gray-900">{task.name}</h2>
          <span className="text-lg text-gray-500">- {year}</span>
        </div>
        <p className="text-gray-600">
          Select intensity level and click squares to track your daily progress
        </p>
      </div>

      {/* Grid Container */}
      <div className="overflow-x-auto">
        <div className="inline-block">
          {/* Month headers */}
          <div className="flex mb-3" style={{ marginLeft: '32px' }}>
            {months.map((month, monthIndex) => (
              <div
                key={month}
                className="text-xs font-medium text-gray-600 text-center"
                style={{ width: '32px', fontSize: '11px' }}
              >
                {month}
              </div>
            ))}
          </div>

          {/* Grid */}
          <div className="flex">
            {/* Day labels */}
            <div className="flex flex-col mr-2">
              {Array.from({ length: 31 }, (_, dayIndex) => {
                const day = dayIndex + 1
                return (
                  <div
                    key={day}
                    className="flex items-center justify-end text-xs text-gray-500 font-medium pr-2"
                    style={{ 
                      height: '12px', 
                      marginBottom: '2px',
                      fontSize: '10px',
                      lineHeight: '12px'
                    }}
                  >
                    {day % 5 === 0 || day === 1 ? day : ''}
                  </div>
                )
              })}
            </div>

            {/* Grid columns (months) */}
            <div className="flex gap-1">
              {months.map((month, monthIndex) => (
                <div key={monthIndex} className="flex flex-col gap-0.5">
                  {Array.from({ length: 31 }, (_, dayIndex) => {
                    const day = dayIndex + 1
                    const valid = isValidDay(monthIndex, day)
                    const todayCell = isToday(monthIndex, day)
                    const cellValue = getTaskValue(monthIndex + 1, day, task.id)
                    
                    return (
                      <div
                        key={`${monthIndex}-${day}`}
                        className={`w-3 h-3 rounded-sm cursor-pointer transition-all duration-150 ${
                          valid
                            ? todayCell
                              ? 'ring-1 ring-gray-900'
                              : 'hover:ring-1 hover:ring-gray-400'
                            : 'cursor-not-allowed'
                        } ${
                          hoveredCell?.month === monthIndex && hoveredCell?.day === day
                            ? 'scale-125 z-10 relative shadow-lg'
                            : ''
                        }`}
                        style={{
                          backgroundColor: valid ? getCellColor(monthIndex + 1, day) : '#f9fafb',
                          opacity: valid ? 1 : 0.3
                        }}
                        onClick={() => valid && handleCellClick(monthIndex, day)}
                        onMouseEnter={() => valid && setHoveredCell({ month: monthIndex, day })}
                        onMouseLeave={() => setHoveredCell(null)}
                        title={
                          valid 
                            ? `${month} ${day}, ${year} - Level: ${cellValue}/4`
                            : ''
                        }
                      />
                    )
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-between mt-4 text-xs text-gray-600">
            <span>Less</span>
            <div className="flex items-center gap-1">
              {[0, 1, 2, 3, 4].map(level => (
                <div
                  key={level}
                  className="w-3 h-3 rounded-sm"
                  style={{
                    backgroundColor: level === 0 ? '#ebedf0' : (() => {
                      const hex = task.color
                      const r = parseInt(hex.slice(1, 3), 16)
                      const g = parseInt(hex.slice(3, 5), 16)
                      const b = parseInt(hex.slice(5, 7), 16)
                      const alphas = [0, 0.25, 0.5, 0.75, 1]
                      return `rgba(${r}, ${g}, ${b}, ${alphas[level]})`
                    })()
                  }}
                />
              ))}
            </div>
            <span>More</span>
          </div>
        </div>
      </div>

      {/* Hover tooltip */}
      {hoveredCell && (
        <div className="mt-6 p-3 bg-gray-900 text-white rounded-lg text-sm inline-block">
          <div className="font-medium">
            {months[hoveredCell.month]} {hoveredCell.day}, {year}
          </div>
          <div className="text-gray-300 mt-1">
            Current: Level {getTaskValue(hoveredCell.month + 1, hoveredCell.day, task.id)}/4
            {selectedIntensity !== getTaskValue(hoveredCell.month + 1, hoveredCell.day, task.id) && (
              <span className="text-blue-300"> → Will change to Level {selectedIntensity}</span>
            )}
          </div>
        </div>
      )}

      {/* Statistics */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-gray-900">
              {(() => {
                let count = 0
                for (let month = 1; month <= 12; month++) {
                  const daysInMonth = getDaysInMonth(month, year)
                  for (let day = 1; day <= daysInMonth; day++) {
                    if (getTaskValue(month, day, task.id) > 0) count++
                  }
                }
                return count
              })()}
            </div>
            <div className="text-sm text-gray-600 font-medium">Active Days</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-gray-900">
              {(() => {
                let activeCount = 0
                let totalDays = 0
                for (let month = 1; month <= 12; month++) {
                  const daysInMonth = getDaysInMonth(month, year)
                  totalDays += daysInMonth
                  for (let day = 1; day <= daysInMonth; day++) {
                    if (getTaskValue(month, day, task.id) > 0) activeCount++
                  }
                }
                return Math.round(activeCount / totalDays * 100)
              })()}%
            </div>
            <div className="text-sm text-gray-600 font-medium">Completion</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-gray-900">
              {(() => {
                let total = 0
                for (let month = 1; month <= 12; month++) {
                  const daysInMonth = getDaysInMonth(month, year)
                  for (let day = 1; day <= daysInMonth; day++) {
                    total += getTaskValue(month, day, task.id)
                  }
                }
                return total
              })()}
            </div>
            <div className="text-sm text-gray-600 font-medium">Total Points</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-gray-900">
              {(() => {
                let total = 0
                let totalDays = 0
                for (let month = 1; month <= 12; month++) {
                  const daysInMonth = getDaysInMonth(month, year)
                  totalDays += daysInMonth
                  for (let day = 1; day <= daysInMonth; day++) {
                    total += getTaskValue(month, day, task.id)
                  }
                }
                return (total / totalDays).toFixed(1)
              })()}
            </div>
            <div className="text-sm text-gray-600 font-medium">Daily Average</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TaskGrid 