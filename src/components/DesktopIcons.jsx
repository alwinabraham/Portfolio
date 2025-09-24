import React, { useState, useRef, useEffect } from 'react'
import './DesktopIcons.css'

function DesktopIcons({ onOpenApp }) {
  const [selectedIcon, setSelectedIcon] = useState(null)
  const [icons, setIcons] = useState([
    { id: 'portfolio', title: 'My Portfolio', icon: '👤', x: 20, y: 20 },
    { id: 'paint', title: 'Paint', icon: '🎨', x: 100, y: 20 },
    { id: 'notepad', title: 'Notepad', icon: '📝', x: 180, y: 20 },
    { id: 'calculator', title: 'Calculator', icon: '🧮', x: 260, y: 20 },
    { id: 'explorer', title: 'File Explorer', icon: '📂', x: 20, y: 100 },
    { id: 'solitaire', title: 'Solitaire', icon: '🃏', x: 100, y: 100 },
    { id: 'recycle', title: 'Recycle Bin', icon: '🗑️', x: 180, y: 100 }
  ])
  
  const [dragging, setDragging] = useState(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const clickTimeoutRef = useRef(null)
  const doubleClickTimeoutRef = useRef(null)

  const handleIconClick = (icon) => {
    setSelectedIcon(icon.id)
    
    // Clear any existing timeout
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current)
    }
    
    // Set timeout for double-click detection
    clickTimeoutRef.current = setTimeout(() => {
      // Single click - just select
      console.log('Single click on', icon.title)
    }, 300)
  }

  const handleIconDoubleClick = (icon) => {
    // Clear single click timeout
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current)
    }
    
    // Open application
    if (icon.id === 'portfolio') {
      onOpenApp('portfolio', 'My Portfolio', '👤')
    } else if (icon.id === 'paint') {
      onOpenApp('paint', 'Paint', '🎨')
    } else if (icon.id === 'notepad') {
      onOpenApp('notepad', 'Notepad', '📝')
    } else if (icon.id === 'calculator') {
      onOpenApp('calculator', 'Calculator', '🧮')
    } else if (icon.id === 'explorer') {
      onOpenApp('explorer', 'File Explorer', '📂')
    } else if (icon.id === 'solitaire') {
      onOpenApp('solitaire', 'Solitaire', '🃏')
    }
    setSelectedIcon(null)
  }

  const handleDesktopClick = (e) => {
    // Close selection when clicking on desktop
    if (e.target.classList.contains('desktop-background') || e.target.classList.contains('desktop-icons')) {
      setSelectedIcon(null)
    }
  }

  const handleMouseDown = (e, icon) => {
    e.preventDefault()
    const rect = e.currentTarget.getBoundingClientRect()
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    })
    setDragging(icon.id)
    setSelectedIcon(icon.id)
  }

  const handleMouseMove = (e) => {
    if (dragging) {
      const icon = icons.find(i => i.id === dragging)
      if (icon) {
        const newX = e.clientX - dragOffset.x - 20 // Account for desktop padding
        const newY = e.clientY - dragOffset.y - 20
        
        setIcons(icons.map(i => 
          i.id === dragging 
            ? { ...i, x: Math.max(0, newX), y: Math.max(0, newY) }
            : i
        ))
      }
    }
  }

  const handleMouseUp = () => {
    setDragging(null)
    setDragOffset({ x: 0, y: 0 })
  }

  useEffect(() => {
    if (dragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [dragging, dragOffset])

  return (
    <div className="desktop-icons" onClick={handleDesktopClick}>
      {icons.map(icon => (
        <div
          key={icon.id}
          className={`desktop-icon ${selectedIcon === icon.id ? 'selected' : ''} ${dragging === icon.id ? 'dragging' : ''}`}
          style={{ left: icon.x, top: icon.y }}
          onClick={(e) => {
            e.stopPropagation()
            handleIconClick(icon)
          }}
          onDoubleClick={(e) => {
            e.stopPropagation()
            handleIconDoubleClick(icon)
          }}
          onMouseDown={(e) => {
            e.stopPropagation()
            handleMouseDown(e, icon)
          }}
        >
          <div className="icon-image">
            {icon.icon}
          </div>
          <div className="icon-label">
            {icon.title}
          </div>
        </div>
      ))}
    </div>
  )
}

export default DesktopIcons
