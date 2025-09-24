import './StartMenu.css'

function StartMenu({ onClose, onOpenApp }) {
  const menuItems = [
    {
      title: 'Programs',
      icon: '📁',
      submenu: [
        { title: 'Portfolio', icon: '👤', app: 'portfolio' },
        { title: 'MS Paint', icon: '🎨', app: 'paint' },
        { title: 'Notepad', icon: '📝', app: 'notepad' },
        { title: 'Calculator', icon: '🧮', app: 'calculator' },
        { title: 'File Explorer', icon: '📂', app: 'explorer' },
        { title: 'Solitaire', icon: '🃏', app: 'solitaire' }
      ]
    },
    { title: 'Documents', icon: '📄', app: 'documents' },
    { title: 'Settings', icon: '⚙️', app: 'settings' },
    { title: 'Find', icon: '🔍', app: 'find' },
    { title: 'Help', icon: '❓', app: 'help' },
    { title: 'Run...', icon: '▶️', app: 'run' }
  ]

  const handleAppClick = (app) => {
    if (app === 'portfolio') {
      onOpenApp('portfolio', 'My Portfolio', '👤')
    } else if (app === 'paint') {
      onOpenApp('paint', 'Paint', '🎨')
    } else if (app === 'notepad') {
      onOpenApp('notepad', 'Notepad', '📝')
    } else if (app === 'calculator') {
      onOpenApp('calculator', 'Calculator', '🧮')
    } else if (app === 'explorer') {
      onOpenApp('explorer', 'File Explorer', '📂')
    } else if (app === 'solitaire') {
      onOpenApp('solitaire', 'Solitaire', '🃏')
    }
    onClose()
  }

  return (
    <div className="start-menu">
      <div className="start-menu-header">
        Windows 95
      </div>
      
      {menuItems.map((item, index) => (
        <div key={index}>
          {item.submenu ? (
            <div className="start-menu-group">
              <div className="start-menu-item">
                <span>{item.icon}</span>
                <span>{item.title}</span>
                <span className="arrow">▶</span>
              </div>
              <div className="start-menu-submenu">
                {item.submenu.map((subItem, subIndex) => (
                  <div
                    key={subIndex}
                    className="start-menu-item submenu-item"
                    onClick={() => handleAppClick(subItem.app)}
                  >
                    <span>{subItem.icon}</span>
                    <span>{subItem.title}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div
              className="start-menu-item"
              onClick={() => handleAppClick(item.app)}
            >
              <span>{item.icon}</span>
              <span>{item.title}</span>
            </div>
          )}
        </div>
      ))}
      
      <div className="start-menu-separator"></div>
      
      <div
        className="start-menu-item"
        onClick={onClose}
      >
        <span>🔚</span>
        <span>Shut Down...</span>
      </div>
    </div>
  )
}

export default StartMenu
