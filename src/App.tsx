import { useEffect, useState } from 'react'
import './App.css'
import {
  CATEGORIES,
  CATEGORY_LABELS,
  WARDROBE,
  describeOutfit,
  randomOutfit,
  type Category,
  type Outfit,
} from './wardrobe'

interface SavedLook {
  id: string
  name: string
  outfit: Outfit
}

const STORAGE_KEY = 'mixnmatch.savedLooks'

function loadSavedLooks(): SavedLook[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as SavedLook[]) : []
  } catch {
    return []
  }
}

function App() {
  const [outfit, setOutfit] = useState<Outfit>(() => randomOutfit())
  const [savedLooks, setSavedLooks] = useState<SavedLook[]>(() => loadSavedLooks())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedLooks))
  }, [savedLooks])

  const cycle = (category: Category, dir: number) => {
    setOutfit((prev) => {
      const count = WARDROBE[category].length
      return { ...prev, [category]: (prev[category] + dir + count) % count }
    })
  }

  const shuffle = () => setOutfit(randomOutfit())

  const saveLook = () => {
    const look: SavedLook = {
      id: `${Date.now()}`,
      name: describeOutfit(outfit),
      outfit: { ...outfit },
    }
    setSavedLooks((prev) => [look, ...prev])
  }

  const removeLook = (id: string) => {
    setSavedLooks((prev) => prev.filter((l) => l.id !== id))
  }

  const wearLook = (look: SavedLook) => setOutfit({ ...look.outfit })

  return (
    <div className="app">
      <header className="hero">
        <h1>
          Mix <span className="amp">&amp;</span> Match
        </h1>
        <p>Build a look, shuffle the wardrobe, and save your favorite outfits.</p>
      </header>

      <main className="builder">
        <section className="rack">
          {CATEGORIES.map((category) => {
            const item = WARDROBE[category][outfit[category]]
            return (
              <div className="slot" key={category}>
                <span className="slot-label">{CATEGORY_LABELS[category]}</span>
                <div className="card" style={{ borderColor: item.color }}>
                  <button
                    className="arrow"
                    aria-label={`Previous ${category}`}
                    onClick={() => cycle(category, -1)}
                  >
                    ‹
                  </button>
                  <div className="card-body">
                    <div
                      className="swatch"
                      style={{ backgroundColor: item.color }}
                      aria-hidden
                    >
                      <span className="emoji">{item.emoji}</span>
                    </div>
                    <span className="item-name">{item.name}</span>
                  </div>
                  <button
                    className="arrow"
                    aria-label={`Next ${category}`}
                    onClick={() => cycle(category, 1)}
                  >
                    ›
                  </button>
                </div>
              </div>
            )
          })}
        </section>

        <div className="controls">
          <button className="btn shuffle" onClick={shuffle}>
            🎲 Shuffle
          </button>
          <button className="btn save" onClick={saveLook}>
            💾 Save Look
          </button>
        </div>
        <p className="current" data-testid="current-outfit">
          Current look: <strong>{describeOutfit(outfit)}</strong>
        </p>
      </main>

      <section className="saved">
        <h2>Saved Looks ({savedLooks.length})</h2>
        {savedLooks.length === 0 ? (
          <p className="empty">No looks saved yet — build one and hit “Save Look”.</p>
        ) : (
          <ul className="saved-list">
            {savedLooks.map((look) => (
              <li className="saved-item" key={look.id}>
                <div className="saved-emojis" aria-hidden>
                  {CATEGORIES.map((c) => (
                    <span key={c}>{WARDROBE[c][look.outfit[c]].emoji}</span>
                  ))}
                </div>
                <span className="saved-name">{look.name}</span>
                <div className="saved-actions">
                  <button className="link" onClick={() => wearLook(look)}>
                    Wear
                  </button>
                  <button className="link danger" onClick={() => removeLook(look.id)}>
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

export default App
