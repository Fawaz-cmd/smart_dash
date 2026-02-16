import React, { useState, useEffect } from 'react';
import {
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Sun,
  Moon,
  Cloud,
  ListTodo,
  StickyNote,
  LayoutDashboard,
  CloudRain,
  Thermometer,
  Wind,
  PlusCircle,
  X,
  Search,
  Calendar,
  AlertCircle,
  Clock,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

const App = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [activeTab, setActiveTab] = useState('dashboard');

  // Advanced Task State
  const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem('tasks')) || []);
  const [newTask, setNewTask] = useState('');
  const [taskPriority, setTaskPriority] = useState('Medium');
  const [taskFilter, setTaskFilter] = useState('All');

  // Advanced Notes State
  const [notes, setNotes] = useState(JSON.parse(localStorage.getItem('notes_v2')) || []);
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [newNote, setNewNote] = useState({ title: '', text: '' });

  // Multi-City Weather State
  const [trackCities, setTrackCities] = useState(JSON.parse(localStorage.getItem('track_cities')) || ['San Francisco', 'London']);
  const [weatherData, setWeatherData] = useState({});
  const [citySearch, setCitySearch] = useState('');
  const [isSearchingCity, setIsSearchingCity] = useState(false);

  // Theme effect
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Persistence effects
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('notes_v2', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('track_cities', JSON.stringify(trackCities));
    trackCities.forEach(city => {
      if (!weatherData[city]) {
        fetchCityWeather(city);
      }
    });
  }, [trackCities]);

  const fetchCityWeather = async (cityName) => {
    const mockConditions = ['Sunny', 'Partly Cloudy', 'Rainy', 'Cloudy', 'Clear Sky'];
    const randomTemp = Math.floor(Math.random() * (35 - 10) + 10);
    const randomCondition = mockConditions[cityName.length % mockConditions.length];

    const mockWeather = {
      temp: randomTemp,
      condition: randomCondition,
      humidity: 60 + (cityName.length % 20),
      wind: 5 + (cityName.length % 15),
      city: cityName
    };

    setWeatherData(prev => ({ ...prev, [cityName]: mockWeather }));
  };

  const addCity = (e) => {
    e.preventDefault();
    if (citySearch.trim() && !trackCities.includes(citySearch)) {
      setTrackCities([...trackCities, citySearch]);
      setCitySearch('');
      setIsSearchingCity(false);
    }
  };

  const removeCity = (city) => {
    setTrackCities(trackCities.filter(c => c !== city));
    const newWeather = { ...weatherData };
    delete newWeather[city];
    setWeatherData(newWeather);
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([{
      id: Date.now(),
      text: newTask,
      priority: taskPriority,
      completed: false,
      date: new Date().toISOString()
    }, ...tasks]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const addNote = (e) => {
    e.preventDefault();
    if (!newNote.text.trim()) return;
    setNotes([{
      id: Date.now(),
      title: newNote.title || 'Untitled Note',
      text: newNote.text,
      date: new Date().toLocaleDateString()
    }, ...notes]);
    setNewNote({ title: '', text: '' });
    setIsAddingNote(false);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const filteredTasks = tasks.filter(t => {
    if (taskFilter === 'All') return true;
    return t.priority === taskFilter;
  });

  return (
    <div className="dashboard-container">
      {/* Background Animated Elements */}
      <div className="bg-animation">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, 50, 0], rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="blob blob-1"
        />
        <motion.div
          animate={{ x: [0, -70, 0], y: [0, 100, 0], rotate: [360, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="blob blob-2"
        />
      </div>

      {/* Sidebar */}
      <aside className="sidebar glass">
        <div className="logo">
          <div className="logo-icon">🚀</div>
          <h2>SmartDash</h2>
        </div>
        <nav>
          <button className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </button>
          <button className={activeTab === 'tasks' ? 'active' : ''} onClick={() => setActiveTab('tasks')}>
            <ListTodo size={20} />
            <span>Tasks</span>
          </button>
          <button className={activeTab === 'notes' ? 'active' : ''} onClick={() => setActiveTab('notes')}>
            <StickyNote size={20} />
            <span>Notes</span>
          </button>
        </nav>
        <div className="sidebar-footer">
          <button onClick={toggleTheme} className="theme-toggle">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="content">
        <header className="main-header">
          <div className="header-text">
            <motion.h1 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              {activeTab === 'dashboard' ? 'Overview' : activeTab === 'tasks' ? 'Task Manager' : 'Vault of Notes'}
            </motion.h1>
            <p className="text-secondary">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
          </div>
          <div className="header-actions">
            {activeTab === 'dashboard' && (
              <button className="premium-btn" onClick={() => setIsSearchingCity(true)}>
                <Plus size={18} /> <span>Track City</span>
              </button>
            )}
            {activeTab === 'notes' && (
              <button className="premium-btn" onClick={() => setIsAddingNote(true)}>
                <Plus size={18} /> <span>New Note</span>
              </button>
            )}
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {/* Dashboard View */}
            {activeTab === 'dashboard' && (
              <div className="advanced-grid">
                {/* Multi-City Weather Grid */}
                <div className="weather-scroll-container">
                  <div className="section-title-row">
                    <h3>Weather Watch</h3>
                    <div className="city-count">{trackCities.length} tracked</div>
                  </div>
                  <div className="weather-grid">
                    {trackCities.map(city => (
                      <motion.div layout key={city} className="glass-card weather-card-compact">
                        <button className="remove-city" onClick={() => removeCity(city)}><X size={14} /></button>
                        {weatherData[city] ? (
                          <>
                            <div className="weather-card-top">
                              <span className="city-name">{city}</span>
                              <Cloud size={18} className="text-accent" />
                            </div>
                            <div className="weather-card-mid">
                              <span className="temp-big">{weatherData[city].temp}°</span>
                              <span className="cond-small">{weatherData[city].condition}</span>
                            </div>
                          </>
                        ) : <div className="loading-spinner-small" />}
                      </motion.div>
                    ))}
                    {isSearchingCity && (
                      <form onSubmit={addCity} className="glass-card city-search-card">
                        <input autoFocus placeholder="Add city name..." value={citySearch} onChange={(e) => setCitySearch(e.target.value)} onBlur={() => !citySearch && setIsSearchingCity(false)} />
                      </form>
                    )}
                  </div>
                </div>

                <div className="dashboard-main-split">
                  {/* Task Summary */}
                  <div className="glass-card summary-card">
                    <div className="widget-header">
                      <h3>Priority Tasks</h3>
                      <AlertCircle size={18} className="text-accent" />
                    </div>
                    <div className="task-preview-list">
                      {tasks.filter(t => !t.completed).sort((a, b) => {
                        const prio = { 'High': 3, 'Medium': 2, 'Low': 1 };
                        return prio[b.priority] - prio[a.priority];
                      }).slice(0, 4).map(task => (
                        <div key={task.id} className="preview-task-item">
                          <div className={`prio-dot ${task.priority.toLowerCase()}`} />
                          <span className="task-text-truncate">{task.text}</span>
                        </div>
                      ))}
                      {tasks.length === 0 && (
                        <div className="empty-msg-v2">
                          <CheckCircle2 size={32} className="opacity-20" />
                          <p>No active tasks</p>
                        </div>
                      )}
                    </div>
                    <button className="ghost-btn" onClick={() => setActiveTab('tasks')}>Expand List <ChevronRight size={14} /></button>
                  </div>

                  {/* Recent Note */}
                  <div className="glass-card summary-card">
                    <div className="widget-header">
                      <h3>Latest Notes</h3>
                      <StickyNote size={18} className="text-accent" />
                    </div>
                    <div className="notes-preview-stack">
                      {notes.slice(0, 2).map(note => (
                        <div key={note.id} className="note-preview-item">
                          <h4>{note.title}</h4>
                          <p>{note.text.substring(0, 40)}...</p>
                        </div>
                      ))}
                      {notes.length === 0 && (
                        <div className="empty-msg-v2">
                          <StickyNote size={32} className="opacity-20" />
                          <p>No notes recorded</p>
                        </div>
                      )}
                    </div>
                    <button className="ghost-btn" onClick={() => setActiveTab('notes')}>Open Vault <ChevronRight size={14} /></button>
                  </div>
                </div>
              </div>
            )}

            {/* Advanced Task Manager View */}
            {activeTab === 'tasks' && (
              <div className="tasks-page">
                <div className="glass-card task-controls">
                  <form onSubmit={addTask} className="advanced-task-form">
                    <input type="text" placeholder="I want to..." value={newTask} onChange={(e) => setNewTask(e.target.value)} />
                    <div className="form-settings">
                      <select value={taskPriority} onChange={(e) => setTaskPriority(e.target.value)}>
                        <option value="High">🔴 High</option>
                        <option value="Medium">🟡 Medium</option>
                        <option value="Low">🟢 Low</option>
                      </select>
                      <button type="submit" className="add-submit-btn">Add Task</button>
                    </div>
                  </form>
                  <div className="filter-bar">
                    <button className={taskFilter === 'All' ? 'active' : ''} onClick={() => setTaskFilter('All')}>All</button>
                    <button className={taskFilter === 'High' ? 'active' : ''} onClick={() => setTaskFilter('High')}>High</button>
                    <button className={taskFilter === 'Medium' ? 'active' : ''} onClick={() => setTaskFilter('Medium')}>Medium</button>
                    <button className={taskFilter === 'Low' ? 'active' : ''} onClick={() => setTaskFilter('Low')}>Low</button>
                  </div>
                </div>

                <div className="full-task-list">
                  <AnimatePresence>
                    {filteredTasks.map(task => (
                      <motion.div layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} key={task.id} className={`advanced-task-card ${task.completed ? 'is-done' : ''}`}>
                        <button className="done-toggle" onClick={() => toggleTask(task.id)}>
                          {task.completed ? <CheckCircle2 size={22} className="text-success" /> : <Circle size={22} />}
                        </button>
                        <div className="task-body">
                          <span className="task-content">{task.text}</span>
                          <div className="task-meta">
                            <span className={`prio-tag ${task.priority.toLowerCase()}`}>{task.priority}</span>
                            <span className="task-time"><Clock size={12} /> {new Date(task.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                        </div>
                        <button className="trash-btn" onClick={() => deleteTask(task.id)}><Trash2 size={18} /></button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {filteredTasks.length === 0 && <div className="empty-state-illust">🍹 No tasks in this view</div>}
                </div>
              </div>
            )}

            {/* Advanced Notes Grid View */}
            {activeTab === 'notes' && (
              <div className="notes-page">
                {isAddingNote && (
                  <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="glass-card note-editor-overlay">
                    <input type="text" placeholder="Note Title..." value={newNote.title} onChange={(e) => setNewNote({ ...newNote, title: e.target.value })} />
                    <textarea placeholder="Write your thoughts..." value={newNote.text} onChange={(e) => setNewNote({ ...newNote, text: e.target.value })} />
                    <div className="editor-actions">
                      <button className="cancel-btn" onClick={() => setIsAddingNote(false)}>Discard</button>
                      <button className="save-btn" onClick={addNote}>Save Note</button>
                    </div>
                  </motion.div>
                )}
                <div className="notes-masonry-grid">
                  <AnimatePresence>
                    {notes.map(note => (
                      <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key={note.id} className="glass-card note-card">
                        <div className="note-card-header">
                          <h3>{note.title}</h3>
                          <button className="note-delete" onClick={() => deleteNote(note.id)}><Trash2 size={16} /></button>
                        </div>
                        <p>{note.text}</p>
                        <div className="note-footer">
                          <Calendar size={12} /> <span>{note.date}</span>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
                {notes.length === 0 && !isAddingNote && <div className="empty-state-illust">📝 Start your collection...</div>}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;
