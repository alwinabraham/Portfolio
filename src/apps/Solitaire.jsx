import { useState, useEffect } from 'react'
import './Solitaire.css'

function Solitaire() {
  const [gameState, setGameState] = useState({
    deck: [],
    waste: [],
    foundations: [[], [], [], []],
    tableau: [[], [], [], [], [], [], []],
    score: 0,
    time: 0,
    moves: 0
  })

  const [selectedCard, setSelectedCard] = useState(null)
  const [gameStarted, setGameStarted] = useState(false)

  const suits = ['♠', '♥', '♦', '♣']
  const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']

  const createDeck = () => {
    const deck = []
    suits.forEach(suit => {
      ranks.forEach((rank, index) => {
        deck.push({
          suit,
          rank,
          value: index + 1,
          color: suit === '♥' || suit === '♦' ? 'red' : 'black',
          faceUp: false
        })
      })
    })
    return shuffleDeck(deck)
  }

  const shuffleDeck = (deck) => {
    const shuffled = [...deck]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

  const dealCards = () => {
    const deck = createDeck()
    const tableau = [[], [], [], [], [], [], []]
    
    // Deal cards to tableau
    for (let col = 0; col < 7; col++) {
      for (let row = 0; row <= col; row++) {
        const card = deck.pop()
        if (row === col) {
          card.faceUp = true // Last card in each column is face up
        }
        tableau[col].push(card)
      }
    }

    setGameState({
      deck: deck,
      waste: [],
      foundations: [[], [], [], []],
      tableau: tableau,
      score: 0,
      time: 0,
      moves: 0
    })
    setGameStarted(true)
  }

  const drawCard = () => {
    setGameState(prev => {
      if (prev.deck.length === 0) {
        // Reshuffle waste pile back to deck
        const newDeck = [...prev.waste].reverse()
        newDeck.forEach(card => card.faceUp = false)
        return {
          ...prev,
          deck: newDeck,
          waste: []
        }
      } else {
        const card = prev.deck.pop()
        card.faceUp = true
        return {
          ...prev,
          deck: [...prev.deck],
          waste: [...prev.waste, card],
          moves: prev.moves + 1
        }
      }
    })
  }

  const isRed = (card) => card.color === 'red'
  const isBlack = (card) => card.color === 'black'

  const canPlaceOnFoundation = (card, foundation) => {
    if (foundation.length === 0) {
      return card.value === 1 // Only Ace can start foundation
    }
    const topCard = foundation[foundation.length - 1]
    return card.suit === topCard.suit && card.value === topCard.value + 1
  }

  const canPlaceOnTableau = (card, column) => {
    if (column.length === 0) {
      return card.value === 13 // Only King can be placed on empty column
    }
    const topCard = column[column.length - 1]
    return topCard.faceUp && 
           isRed(card) !== isRed(topCard) && 
           card.value === topCard.value - 1
  }

  const handleCardClick = (card, source, sourceIndex) => {
    if (!card.faceUp) {
      // Flip card
      setGameState(prev => ({
        ...prev,
        [source]: prev[source].map((item, index) => 
          index === sourceIndex ? { ...item, faceUp: true } : item
        )
      }))
      return
    }

    if (selectedCard) {
      // Try to place card
      const success = tryMoveCard(card, selectedCard, source, sourceIndex)
      setSelectedCard(null)
    } else {
      setSelectedCard({ card, source, sourceIndex })
    }
  }

  const tryMoveCard = (targetCard, sourceCard, source, sourceIndex) => {
    const { card, source: selectedSource, sourceIndex: selectedIndex } = sourceCard

    // Try foundation first
    for (let i = 0; i < 4; i++) {
      if (canPlaceOnFoundation(card, gameState.foundations[i])) {
        moveCardToFoundation(selectedSource, selectedIndex, i)
        return true
      }
    }

    // Try tableau
    for (let i = 0; i < 7; i++) {
      if (canPlaceOnTableau(card, gameState.tableau[i])) {
        moveCardToTableau(selectedSource, selectedIndex, i)
        return true
      }
    }

    return false
  }

  const moveCardToFoundation = (source, sourceIndex, foundationIndex) => {
    setGameState(prev => {
      const card = prev[source][sourceIndex]
      return {
        ...prev,
        [source]: prev[source].filter((_, index) => index !== sourceIndex),
        foundations: prev.foundations.map((foundation, index) => 
          index === foundationIndex ? [...foundation, card] : foundation
        ),
        score: prev.score + 10,
        moves: prev.moves + 1
      }
    })
  }

  const moveCardToTableau = (source, sourceIndex, tableauIndex) => {
    setGameState(prev => {
      const card = prev[source][sourceIndex]
      return {
        ...prev,
        [source]: prev[source].filter((_, index) => index !== sourceIndex),
        tableau: prev.tableau.map((column, index) => 
          index === tableauIndex ? [...column, card] : column
        ),
        moves: prev.moves + 1
      }
    })
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const renderCard = (card, source, index) => {
    if (!card.faceUp) {
      return (
        <div 
          key={index}
          className="card card-back"
          onClick={() => handleCardClick(card, source, index)}
        >
          🂠
        </div>
      )
    }

    return (
      <div 
        key={index}
        className={`card ${isRed(card) ? 'red' : 'black'} ${selectedCard?.card === card ? 'selected' : ''}`}
        onClick={() => handleCardClick(card, source, index)}
      >
        <div className="card-rank">{card.rank}</div>
        <div className="card-suit">{card.suit}</div>
      </div>
    )
  }

  const renderTableauColumn = (column, columnIndex) => {
    return (
      <div key={columnIndex} className="tableau-column">
        {column.map((card, cardIndex) => renderCard(card, 'tableau', cardIndex))}
      </div>
    )
  }

  useEffect(() => {
    if (gameStarted) {
      const timer = setInterval(() => {
        setGameState(prev => ({ ...prev, time: prev.time + 1 }))
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [gameStarted])

  return (
    <div className="solitaire-app">
      <div className="solitaire-header">
        <div className="game-info">
          <span>Score: {gameState.score}</span>
          <span>Time: {formatTime(gameState.time)}</span>
          <span>Moves: {gameState.moves}</span>
        </div>
        <div className="game-controls">
          <button className="win95-button" onClick={dealCards}>
            New Game
          </button>
        </div>
      </div>

      <div className="solitaire-board">
        <div className="top-area">
          <div className="deck-area">
            <div className="deck" onClick={drawCard}>
              {gameState.deck.length > 0 ? '🂠' : ''}
            </div>
            <div className="waste-pile">
              {gameState.waste.slice(-3).map((card, index) => renderCard(card, 'waste', index))}
            </div>
          </div>
          
          <div className="foundations">
            {gameState.foundations.map((foundation, index) => (
              <div key={index} className="foundation-pile">
                {foundation.length > 0 ? foundation.map((card, cardIndex) => renderCard(card, 'foundations', cardIndex)) : '○'}
              </div>
            ))}
          </div>
        </div>

        <div className="tableau">
          {gameState.tableau.map((column, index) => renderTableauColumn(column, index))}
        </div>
      </div>

      <div className="solitaire-status">
        <span>{gameStarted ? 'Game in progress' : 'Click New Game to start'}</span>
        {selectedCard && <span>Card selected - click destination</span>}
      </div>
    </div>
  )
}

export default Solitaire
