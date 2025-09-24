import React, { useState, useRef, useEffect, useCallback } from 'react'
import './Window.css'

function Window({ 
  window, 
  isActive, 
  onClose, 
  onMinimize, 
  onMaximize, 
  onFocus, 
  onUpdatePosition,
  onUpdateSize,
  children 
}) {
  const [position, setPosition] = useState({ x: window.x, y: window.y })
  const [size, setSize] = useState({ width: window.width, height: window.height })
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const windowRef = useRef(null)

  // Update position when window prop changes
  useEffect(() => {
    setPosition({ x: window.x, y: window.y })
    setSize({ width: window.width, height: window.height })
  }, [window.x, window.y, window.width, window.height])

  const handleMouseDown = (e) => {
    // Check if clicking on title bar or any element within it
    const titleBar = e.target.closest('.window-title-bar')
    const isControlButton = e.target.closest('.window-controls')
    
    console.log('Mouse down on window:', { titleBar: !!titleBar, isControlButton: !!isControlButton })
    
    if (titleBar && !isControlButton) {
      console.log('Starting drag for window:', window.title)
      e.preventDefault()
      setIsDragging(true)
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      })
      onFocus()
    }
  }

  const handleMouseMove = useCallback((e) => {
    if (isDragging) {
      e.preventDefault()
      const newX = e.clientX - dragStart.x
      const newY = e.clientY - dragStart.y
      
      // Keep window within bounds
      const currentWidth = window.maximized ? window.innerWidth : size.width
      const currentHeight = window.maximized ? window.innerHeight - 32 : size.height
      const maxX = window.innerWidth - currentWidth
      const maxY = window.innerHeight - currentHeight - 32 // Account for taskbar
      
      const boundedX = Math.max(0, Math.min(newX, maxX))
      const boundedY = Math.max(0, Math.min(newY, maxY))
      
      setPosition({ x: boundedX, y: boundedY })
      
      // Update parent state
      if (onUpdatePosition) {
        onUpdatePosition(boundedX, boundedY)
      }
    }
  }, [isDragging, dragStart, window.maximized, size.width, size.height, onUpdatePosition])

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleResizeMouseDown = (e) => {
    e.stopPropagation()
    setIsResizing(true)
    setDragStart({
      x: e.clientX,
      y: e.clientY
    })
  }

  const handleResizeMouseMove = (e) => {
    if (isResizing) {
      const newWidth = Math.max(200, e.clientX - position.x)
      const newHeight = Math.max(100, e.clientY - position.y)
      setSize({ width: newWidth, height: newHeight })
      
      // Update parent state
      if (onUpdateSize) {
        onUpdateSize(newWidth, newHeight)
      }
    }
  }

  const handleResizeMouseUp = () => {
    setIsResizing(false)
  }

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging, handleMouseMove, handleMouseUp])

  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleResizeMouseMove)
      document.addEventListener('mouseup', handleResizeMouseUp)
      
      return () => {
        document.removeEventListener('mousemove', handleResizeMouseMove)
        document.removeEventListener('mouseup', handleResizeMouseUp)
      }
    }
  }, [isResizing])

  if (window.minimized) {
    return null
  }

  const windowStyle = {
    left: position.x,
    top: position.y,
    width: window.maximized ? '100vw' : size.width,
    height: window.maximized ? 'calc(100vh - 28px)' : size.height,
    zIndex: window.zIndex
  }

  return (
    <div
      ref={windowRef}
      className={`win95-window ${isActive ? 'active' : 'inactive'} ${isDragging ? 'dragging' : ''}`}
      style={windowStyle}
      onMouseDown={handleMouseDown}
    >
      <div className="window-title-bar">
        <div className="window-title">
          {window.icon} {window.title}
        </div>
        <div className="window-controls">
          <button
            className="window-control-button minimize"
            onClick={onMinimize}
            title="Minimize"
          >
            _
          </button>
          <button
            className="window-control-button maximize"
            onClick={onMaximize}
            title="Maximize"
          >
            □
          </button>
          <button
            className="window-control-button close"
            onClick={onClose}
            title="Close"
          >
            ×
          </button>
        </div>
      </div>
      
      <div className="window-content">
        {children}
      </div>
      
      {!window.maximized && (
        <div
          className="window-resize-handle"
          onMouseDown={handleResizeMouseDown}
        />
      )}
    </div>
  )
}

export default Window
