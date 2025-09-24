import { useState } from 'react'
import './FileExplorer.css'

function FileExplorer() {
  const [currentPath, setCurrentPath] = useState('C:\\')
  const [selectedItem, setSelectedItem] = useState(null)
  const [viewMode, setViewMode] = useState('list') // 'list' or 'details'

  const fileSystem = {
    'C:\\': {
      type: 'folder',
      children: {
        'Program Files': { type: 'folder', children: {} },
        'Windows': { type: 'folder', children: {} },
        'Users': { type: 'folder', children: {} },
        'Documents': { type: 'folder', children: {} },
        'Projects': { type: 'folder', children: {} },
        'README.txt': { type: 'file', size: '1.2 KB', modified: '2024-01-15' },
        'config.ini': { type: 'file', size: '512 bytes', modified: '2024-01-10' }
      }
    },
    'C:\\Projects': {
      type: 'folder',
      children: {
        'portfolio-website': { type: 'folder', children: {} },
        'ecommerce-app': { type: 'folder', children: {} },
        'task-manager': { type: 'folder', children: {} },
        'project-notes.txt': { type: 'file', size: '3.5 KB', modified: '2024-01-20' }
      }
    },
    'C:\\Documents': {
      type: 'folder',
      children: {
        'resume.pdf': { type: 'file', size: '245 KB', modified: '2024-01-18' },
        'cover-letter.doc': { type: 'file', size: '45 KB', modified: '2024-01-16' },
        'notes.txt': { type: 'file', size: '2.1 KB', modified: '2024-01-14' }
      }
    }
  }

  const getCurrentFolder = () => {
    return fileSystem[currentPath] || { type: 'folder', children: {} }
  }

  const getFolderContents = () => {
    const folder = getCurrentFolder()
    return Object.entries(folder.children || {}).map(([name, data]) => ({
      name,
      ...data
    }))
  }

  const navigateToFolder = (folderName) => {
    const newPath = currentPath.endsWith('\\') 
      ? currentPath + folderName 
      : currentPath + '\\' + folderName
    setCurrentPath(newPath)
    setSelectedItem(null)
  }

  const navigateUp = () => {
    if (currentPath !== 'C:\\') {
      const parts = currentPath.split('\\')
      parts.pop()
      const newPath = parts.join('\\') + '\\'
      setCurrentPath(newPath)
      setSelectedItem(null)
    }
  }

  const getItemIcon = (item) => {
    if (item.type === 'folder') {
      return '📁'
    }
    
    const extension = item.name.split('.').pop().toLowerCase()
    switch (extension) {
      case 'txt': return '📄'
      case 'pdf': return '📕'
      case 'doc': case 'docx': return '📘'
      case 'jpg': case 'png': case 'gif': return '🖼️'
      case 'exe': return '⚙️'
      case 'zip': case 'rar': return '📦'
      default: return '📄'
    }
  }

  const formatFileSize = (size) => {
    return size || '0 bytes'
  }

  const formatDate = (date) => {
    return date || 'Unknown'
  }

  const handleItemDoubleClick = (item) => {
    if (item.type === 'folder') {
      navigateToFolder(item.name)
    } else {
      // In a real app, this would open the file
      alert(`Opening ${item.name}...`)
    }
  }

  const handleItemClick = (item) => {
    setSelectedItem(item.name)
  }

  const getContextMenu = (item) => {
    return [
      { label: 'Open', action: () => handleItemDoubleClick(item) },
      { label: 'Properties', action: () => alert(`Properties for ${item.name}`) },
      { label: 'Rename', action: () => alert(`Rename ${item.name}`) },
      { label: 'Delete', action: () => alert(`Delete ${item.name}`) }
    ]
  }

  return (
    <div className="file-explorer-app">
      <div className="explorer-toolbar">
        <div className="toolbar-group">
          <button className="win95-button" onClick={navigateUp}>
            ↑ Up
          </button>
          <button className="win95-button" onClick={() => setCurrentPath('C:\\')}>
            🏠 Home
          </button>
        </div>
        
        <div className="toolbar-group">
          <button 
            className={`win95-button ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            📋 List
          </button>
          <button 
            className={`win95-button ${viewMode === 'details' ? 'active' : ''}`}
            onClick={() => setViewMode('details')}
          >
            📊 Details
          </button>
        </div>
      </div>

      <div className="explorer-address-bar">
        <label>Address:</label>
        <input 
          type="text" 
          className="win95-input address-input"
          value={currentPath}
          onChange={(e) => setCurrentPath(e.target.value)}
        />
      </div>

      <div className="explorer-content">
        {viewMode === 'list' ? (
          <div className="list-view">
            {getFolderContents().map((item, index) => (
              <div
                key={index}
                className={`list-item ${selectedItem === item.name ? 'selected' : ''}`}
                onClick={() => handleItemClick(item)}
                onDoubleClick={() => handleItemDoubleClick(item)}
              >
                <span className="item-icon">{getItemIcon(item)}</span>
                <span className="item-name">{item.name}</span>
                <span className="item-type">{item.type === 'folder' ? 'File Folder' : 'File'}</span>
                <span className="item-size">{formatFileSize(item.size)}</span>
                <span className="item-date">{formatDate(item.modified)}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="details-view">
            <div className="details-header">
              <span className="header-icon">Icon</span>
              <span className="header-name">Name</span>
              <span className="header-size">Size</span>
              <span className="header-type">Type</span>
              <span className="header-modified">Modified</span>
            </div>
            {getFolderContents().map((item, index) => (
              <div
                key={index}
                className={`details-item ${selectedItem === item.name ? 'selected' : ''}`}
                onClick={() => handleItemClick(item)}
                onDoubleClick={() => handleItemDoubleClick(item)}
              >
                <span className="item-icon">{getItemIcon(item)}</span>
                <span className="item-name">{item.name}</span>
                <span className="item-size">{formatFileSize(item.size)}</span>
                <span className="item-type">{item.type === 'folder' ? 'File Folder' : 'File'}</span>
                <span className="item-date">{formatDate(item.modified)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="explorer-status-bar">
        <span>{getFolderContents().length} objects</span>
        <span>{selectedItem || 'No selection'}</span>
        <span>{currentPath}</span>
      </div>
    </div>
  )
}

export default FileExplorer
