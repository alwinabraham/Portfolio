import { useState, useRef } from 'react'
import './Notepad.css'

function Notepad() {
  const [content, setContent] = useState('Welcome to Notepad!\n\nThis is your personal writing space.\n\nYou can type anything you want here...\n\n- Notes\n- Ideas\n- Thoughts\n- Todo lists\n- Stories\n\nEnjoy writing!')
  const [fileName, setFileName] = useState('Untitled')
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const textareaRef = useRef(null)

  const handleContentChange = (e) => {
    setContent(e.target.value)
    setHasUnsavedChanges(true)
  }

  const newFile = () => {
    if (hasUnsavedChanges) {
      const confirm = window.confirm('Do you want to save changes to ' + fileName + '?')
      if (confirm) {
        saveFile()
      }
    }
    setContent('')
    setFileName('Untitled')
    setHasUnsavedChanges(false)
  }

  const openFile = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.txt'
    input.onchange = (e) => {
      const file = e.target.files[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          setContent(e.target.result)
          setFileName(file.name)
          setHasUnsavedChanges(false)
        }
        reader.readAsText(file)
      }
    }
    input.click()
  }

  const saveFile = () => {
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName.endsWith('.txt') ? fileName : fileName + '.txt'
    link.click()
    URL.revokeObjectURL(url)
    setHasUnsavedChanges(false)
  }

  const saveAsFile = () => {
    const newFileName = prompt('Enter filename:', fileName)
    if (newFileName) {
      setFileName(newFileName)
      saveFile()
    }
  }

  const selectAll = () => {
    textareaRef.current.select()
  }

  const findText = () => {
    const searchText = prompt('Find:', '')
    if (searchText) {
      const textarea = textareaRef.current
      const text = textarea.value
      const index = text.indexOf(searchText)
      if (index !== -1) {
        textarea.focus()
        textarea.setSelectionRange(index, index + searchText.length)
      } else {
        alert('Text not found!')
      }
    }
  }

  const replaceText = () => {
    const findText = prompt('Find:', '')
    if (findText) {
      const replaceText = prompt('Replace with:', '')
      if (replaceText !== null) {
        const newContent = content.replace(new RegExp(findText, 'g'), replaceText)
        setContent(newContent)
        setHasUnsavedChanges(true)
      }
    }
  }

  const insertDateTime = () => {
    const now = new Date()
    const dateTime = now.toLocaleString()
    const textarea = textareaRef.current
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const newContent = content.substring(0, start) + dateTime + content.substring(end)
    setContent(newContent)
    setHasUnsavedChanges(true)
    
    // Set cursor position after inserted text
    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(start + dateTime.length, start + dateTime.length)
    }, 0)
  }

  const wordWrap = () => {
    // This is a simple implementation - in a real app you'd toggle word wrap
    alert('Word wrap toggled!')
  }

  return (
    <div className="notepad-app">
      <div className="notepad-menu">
        <div className="menu-bar">
          <div className="menu-item">
            <span className="menu-title">File</span>
            <div className="menu-dropdown">
              <div className="menu-option" onClick={newFile}>New</div>
              <div className="menu-option" onClick={openFile}>Open...</div>
              <div className="menu-separator"></div>
              <div className="menu-option" onClick={saveFile}>Save</div>
              <div className="menu-option" onClick={saveAsFile}>Save As...</div>
            </div>
          </div>
          
          <div className="menu-item">
            <span className="menu-title">Edit</span>
            <div className="menu-dropdown">
              <div className="menu-option" onClick={selectAll}>Select All</div>
              <div className="menu-separator"></div>
              <div className="menu-option" onClick={findText}>Find...</div>
              <div className="menu-option" onClick={replaceText}>Replace...</div>
            </div>
          </div>
          
          <div className="menu-item">
            <span className="menu-title">Search</span>
            <div className="menu-dropdown">
              <div className="menu-option" onClick={findText}>Find...</div>
              <div className="menu-option" onClick={replaceText}>Replace...</div>
            </div>
          </div>
          
          <div className="menu-item">
            <span className="menu-title">Help</span>
            <div className="menu-dropdown">
              <div className="menu-option" onClick={() => alert('Notepad Help\n\nThis is a Windows 95 style Notepad application.\n\nYou can write, edit, and save text files.\n\nUse the menu options to perform various operations.')}>
                Help Topics
              </div>
              <div className="menu-separator"></div>
              <div className="menu-option" onClick={() => alert('About Notepad\n\nVersion 1.0\n\nA Windows 95 style text editor built with React.')}>
                About Notepad
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="notepad-content">
        <textarea
          ref={textareaRef}
          className="notepad-textarea"
          value={content}
          onChange={handleContentChange}
          placeholder="Start typing..."
          spellCheck={false}
        />
      </div>

      <div className="notepad-status-bar">
        <span>{hasUnsavedChanges ? 'Modified' : 'Ready'}</span>
        <span>Ln 1, Col 1</span>
        <span>{fileName}</span>
      </div>
    </div>
  )
}

export default Notepad
