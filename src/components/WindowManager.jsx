import { useState, useRef } from 'react'
import Window from './Window'
import Portfolio from '../apps/Portfolio'
import Paint from '../apps/Paint'
import Notepad from '../apps/Notepad'
import Calculator from '../apps/Calculator'
import FileExplorer from '../apps/FileExplorer'
import Solitaire from '../apps/Solitaire'

function WindowManager({ windows, activeWindow, onClose, onMinimize, onMaximize, onFocus, onUpdatePosition, onUpdateSize }) {

  const renderAppContent = (window) => {
    switch (window.type) {
      case 'portfolio':
        return <Portfolio />
      case 'paint':
        return <Paint />
      case 'notepad':
        return <Notepad />
      case 'calculator':
        return <Calculator />
      case 'explorer':
        return <FileExplorer />
      case 'solitaire':
        return <Solitaire />
      default:
        return <div>Unknown Application</div>
    }
  }

  return (
    <>
      {windows.map(window => (
        <Window
          key={window.id}
          window={window}
          isActive={activeWindow === window.id}
          onClose={() => onClose(window.id)}
          onMinimize={() => onMinimize(window.id)}
          onMaximize={() => onMaximize(window.id)}
          onFocus={() => onFocus(window.id)}
          onUpdatePosition={(x, y) => onUpdatePosition(window.id, x, y)}
          onUpdateSize={(width, height) => onUpdateSize(window.id, width, height)}
        >
          {renderAppContent(window)}
        </Window>
      ))}
    </>
  )
}

export default WindowManager
