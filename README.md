# Task Heatmap Journal 📅

A beautiful, intuitive journaling app that helps you track various tasks and habits using a visual heatmap interface, similar to GitHub's contribution graph. Perfect for building consistency and visualizing your progress over time.

## ✨ Features

- **📊 Visual Heatmap**: Annual calendar grid that fills up with colors as you track your progress
- **🎨 Color Coding**: Customize colors for each task to create your personalized tracking system
- **📈 Progress Levels**: Track intensity from 0-4 levels for each day
- **💾 Local Storage**: Your data is saved locally in your browser
- **📱 Responsive Design**: Works beautifully on desktop, tablet, and mobile
- **🎯 Multiple Tasks**: Track unlimited tasks simultaneously
- **🔧 Task Management**: Add, edit, and delete tasks as needed
- **🎨 Color Customization**: Choose from preset colors or pick custom colors
- **📅 Year Navigation**: View different years to see your long-term progress
- **💡 Intuitive Interface**: Clean, modern UI that's easy to use

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd task-heatmap-journal
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🎯 How to Use

### 1. Create Your First Task
- Click the "Add Task" button in the header
- Enter a task name (e.g., "Exercise", "Read", "Meditate")
- Choose a color for your task
- Click "Add Task"

### 2. Track Your Progress
- Select the task you want to track from the task buttons
- Click on any day in the calendar to increase the progress level (0-4)
- The square will fill with your chosen color based on the intensity
- Click multiple times to cycle through levels (0 → 1 → 2 → 3 → 4 → 0)

### 3. Customize Colors
- Click the "Colors" button in the header
- Select a task to customize
- Choose from the preset color palette or use a custom color
- See a live preview of how the colors will look

### 4. Manage Tasks
- Edit task names by clicking the edit icon
- Delete tasks you no longer need
- All your progress data is preserved

### 5. Navigate Years
- Use the year navigation buttons to view different years
- Your data persists across all years

## 🎨 Color System

The app uses a 5-level intensity system:
- **Level 0**: Empty/transparent (no activity)
- **Level 1**: 25% opacity of your chosen color
- **Level 2**: 50% opacity 
- **Level 3**: 75% opacity
- **Level 4**: 100% opacity (full intensity)

## 💾 Data Storage

All your data is stored locally in your browser using localStorage. This means:
- ✅ Your data stays private and secure
- ✅ No internet connection required
- ✅ Fast performance
- ⚠️ Data is tied to your browser (won't sync across devices)
- ⚠️ Clearing browser data will remove your progress

## 🛠️ Built With

- **React 19** - Frontend library
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **date-fns** - Date manipulation library
- **Lucide React** - Beautiful icons
- **LocalStorage API** - Data persistence

## 📱 Browser Support

Works on all modern browsers including:
- Chrome/Chromium
- Firefox
- Safari
- Edge

## 🎨 Use Cases

Perfect for tracking:
- 🏃‍♀️ **Exercise & Fitness**: Workout intensity, steps, gym visits
- 📚 **Learning**: Study sessions, reading time, practice hours
- 🧘‍♀️ **Wellness**: Meditation, mood tracking, sleep quality
- 💼 **Work**: Productivity levels, focus time, project progress
- 🎨 **Hobbies**: Creative work, skill practice, hobby time
- 💧 **Health**: Water intake, medication, symptoms
- 🌱 **Habits**: Any habit you want to build or track

## 🔮 Future Ideas

- Export data to CSV/JSON
- Dark mode
- Statistics and insights
- Goal setting and streaks
- Data backup/sync options
- Mobile app version
- Habit templates
- Progress notifications

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

---

**Start tracking your progress today and watch your consistency grow! 🌟**
