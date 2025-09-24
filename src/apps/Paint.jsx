import { useState, useRef, useEffect } from 'react'
import './Paint.css'

function Paint() {
  const canvasRef = useRef(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [currentTool, setCurrentTool] = useState('pencil')
  const [currentColor, setCurrentColor] = useState('#000000')
  const [brushSize, setBrushSize] = useState(2)
  const [canvasSize, setCanvasSize] = useState({ width: 600, height: 400 })

  const colors = [
    '#000000', '#800000', '#008000', '#808000', '#000080', '#800080',
    '#008080', '#C0C0C0', '#808080', '#FF0000', '#00FF00', '#FFFF00',
    '#0000FF', '#FF00FF', '#00FFFF', '#FFFFFF'
  ]

  const tools = [
    { id: 'pencil', name: 'Pencil', icon: '✏️' },
    { id: 'brush', name: 'Brush', icon: '🖌️' },
    { id: 'eraser', name: 'Eraser', icon: '🧽' },
    { id: 'line', name: 'Line', icon: '📏' },
    { id: 'rectangle', name: 'Rectangle', icon: '⬜' },
    { id: 'circle', name: 'Circle', icon: '⭕' },
    { id: 'fill', name: 'Fill', icon: '🪣' }
  ]

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    
    // Set canvas size
    canvas.width = canvasSize.width
    canvas.height = canvasSize.height
    
    // Fill with white background
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }, [canvasSize])

  const startDrawing = (e) => {
    setIsDrawing(true)
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.strokeStyle = currentColor
    ctx.lineWidth = brushSize
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
  }

  const draw = (e) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  const saveImage = () => {
    const canvas = canvasRef.current
    const link = document.createElement('a')
    link.download = 'paint-drawing.png'
    link.href = canvas.toDataURL()
    link.click()
  }

  const resizeCanvas = (width, height) => {
    setCanvasSize({ width, height })
  }

  return (
    <div className="paint-app">
      <div className="paint-toolbar">
        <div className="tool-group">
          <div className="tool-group-title">Tools</div>
          <div className="tools">
            {tools.map(tool => (
              <button
                key={tool.id}
                className={`tool-button ${currentTool === tool.id ? 'active' : ''}`}
                onClick={() => setCurrentTool(tool.id)}
                title={tool.name}
              >
                <span className="tool-icon">{tool.icon}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="tool-group">
          <div className="tool-group-title">Colors</div>
          <div className="color-palette">
            {colors.map(color => (
              <button
                key={color}
                className={`color-button ${currentColor === color ? 'active' : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => setCurrentColor(color)}
                title={color}
              />
            ))}
          </div>
        </div>

        <div className="tool-group">
          <div className="tool-group-title">Size</div>
          <select 
            className="win95-input size-select"
            value={brushSize}
            onChange={(e) => setBrushSize(Number(e.target.value))}
          >
            <option value={1}>1px</option>
            <option value={2}>2px</option>
            <option value={4}>4px</option>
            <option value={8}>8px</option>
            <option value={12}>12px</option>
            <option value={16}>16px</option>
          </select>
        </div>

        <div className="tool-group">
          <div className="tool-group-title">Canvas</div>
          <button className="win95-button" onClick={() => resizeCanvas(800, 600)}>
            800x600
          </button>
          <button className="win95-button" onClick={() => resizeCanvas(1024, 768)}>
            1024x768
          </button>
        </div>

        <div className="tool-group">
          <div className="tool-group-title">File</div>
          <button className="win95-button" onClick={clearCanvas}>
            New
          </button>
          <button className="win95-button" onClick={saveImage}>
            Save
          </button>
        </div>
      </div>

      <div className="paint-canvas-container">
        <canvas
          ref={canvasRef}
          className="paint-canvas"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          style={{
            border: '2px inset #c0c0c0',
            cursor: currentTool === 'eraser' ? 'crosshair' : 'crosshair'
          }}
        />
      </div>

      <div className="paint-status-bar">
        <span>Ready</span>
        <span>Canvas: {canvasSize.width}x{canvasSize.height}</span>
        <span>Tool: {currentTool}</span>
      </div>
    </div>
  )
}

export default Paint
