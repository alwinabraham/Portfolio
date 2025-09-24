import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Taskbar from './Taskbar'
import DesktopIcons from './DesktopIcons'
import WindowManager from './WindowManager'
import StartMenu from './StartMenu'
import './Desktop.css'

// Import application components
import Portfolio from '../apps/Portfolio'
import Paint from '../apps/Paint'
import Notepad from '../apps/Notepad'
import Calculator from '../apps/Calculator'
import FileExplorer from '../apps/FileExplorer'
import Solitaire from '../apps/Solitaire'

function Desktop() {
  const [startMenuOpen, setStartMenuOpen] = useState(false)
  const [windows, setWindows] = useState([])
  const [activeWindow, setActiveWindow] = useState(null)

  const openWindow = (appType, title, icon) => {
    const newWindow = {
      id: Date.now(),
      type: appType,
      title: title,
      icon: icon,
      x: 100 + windows.length * 30,
      y: 100 + windows.length * 30,
      width: 600,
      height: 400,
      minimized: false,
      maximized: false,
      zIndex: windows.length + 1
    }
    setWindows([...windows, newWindow])
    setActiveWindow(newWindow.id)
    setStartMenuOpen(false)
  }

  const closeWindow = (windowId) => {
    setWindows(windows.filter(w => w.id !== windowId))
    if (activeWindow === windowId) {
      setActiveWindow(null)
    }
  }

  const minimizeWindow = (windowId) => {
    setWindows(windows.map(w => 
      w.id === windowId ? { ...w, minimized: !w.minimized } : w
    ))
    // If minimizing the active window, clear active window
    if (activeWindow === windowId) {
      setActiveWindow(null)
    }
  }

  const maximizeWindow = (windowId) => {
    setWindows(windows.map(w => 
      w.id === windowId ? { ...w, maximized: !w.maximized } : w
    ))
  }

  const focusWindow = (windowId) => {
    setActiveWindow(windowId)
    setWindows(windows.map(w => ({ ...w, zIndex: w.id === windowId ? windows.length + 1 : w.zIndex })))
  }

  const handleTaskbarWindowClick = (windowId) => {
    const window = windows.find(w => w.id === windowId)
    if (window) {
      if (window.minimized) {
        // Restore window
        setWindows(windows.map(w => 
          w.id === windowId ? { ...w, minimized: false } : w
        ))
        setActiveWindow(windowId)
      } else {
        // Focus window if not minimized
        focusWindow(windowId)
      }
    }
  }

  const updateWindowPosition = (windowId, x, y) => {
    setWindows(windows.map(w => 
      w.id === windowId ? { ...w, x, y } : w
    ))
  }

  const updateWindowSize = (windowId, width, height) => {
    setWindows(windows.map(w => 
      w.id === windowId ? { ...w, width, height } : w
    ))
  }

  return (
    <div className="desktop">
      {/* Desktop Background */}
      <div className="desktop-background">
        <DesktopIcons onOpenApp={openWindow} />
        
        {/* Windows */}
        <WindowManager 
          windows={windows}
          activeWindow={activeWindow}
          onClose={closeWindow}
          onMinimize={minimizeWindow}
          onMaximize={maximizeWindow}
          onFocus={focusWindow}
          onUpdatePosition={updateWindowPosition}
          onUpdateSize={updateWindowSize}
        />
      </div>

      {/* Taskbar */}
      <Taskbar 
        windows={windows}
        onStartMenuClick={() => setStartMenuOpen(!startMenuOpen)}
        onWindowClick={handleTaskbarWindowClick}
        activeWindow={activeWindow}
      />

      {/* Start Menu */}
      {startMenuOpen && (
        <StartMenu 
          onClose={() => setStartMenuOpen(false)}
          onOpenApp={openWindow}
        />
      )}

      {/* Application Routes */}
      <Routes>
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/paint" element={<Paint />} />
        <Route path="/notepad" element={<Notepad />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/explorer" element={<FileExplorer />} />
        <Route path="/solitaire" element={<Solitaire />} />
      </Routes>
    </div>
  )
}

export default Desktop
