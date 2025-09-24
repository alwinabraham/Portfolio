import { useState, useEffect } from 'react'
import './Taskbar.css'

function Taskbar({ windows, onStartMenuClick, onWindowClick, activeWindow }) {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    })
  }

  return (
    <div className="taskbar">
      <button 
        className="start-button"
        onClick={onStartMenuClick}
      >
        Start
      </button>
      
      <div className="taskbar-apps">
        {windows.map(window => (
          <button
            key={window.id}
            className={`taskbar-app ${activeWindow === window.id ? 'active' : ''} ${window.minimized ? 'minimized' : ''}`}
            onClick={() => onWindowClick(window.id)}
          >
            {window.icon && (
              <img src={window.icon} alt="" className="taskbar-icon" />
            )}
            {window.title}
          </button>
        ))}
      </div>

      <div className="system-tray">
        <div className="clock">
          {formatTime(currentTime)}
        </div>
      </div>
    </div>
  )
}

export default Taskbar
