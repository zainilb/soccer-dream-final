import { useEffect, useState, type FormEvent } from 'react'
import PageHeader from '../components/PageHeader'
import PlayerTable from '../components/PlayerTable'
import { starterPlayers } from '../data/players'
import type { Player } from '../types'

const STORAGE_KEY = 'soccer-dream-players'

// Get saved players when the page opens; otherwise use the starter list.
function getSavedPlayers(): Player[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed: unknown = JSON.parse(saved)
      if (Array.isArray(parsed)) return parsed as Player[]
    }
  } catch {
    // If browser storage is unavailable, show the sample players.
  }
  return starterPlayers
}

function Players() {
  const [players, setPlayers] = useState<Player[]>(getSavedPlayers)
  const [name, setName] = useState('')
  const [position, setPosition] = useState('')
  const [country, setCountry] = useState('')
  const [skill, setSkill] = useState('')

  // Keep additions and deletions when the user refreshes the page.
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(players)) } catch { /* storage disabled */ }
  }, [players])

  // This function uses TypeScript types and adds a new record to the table.
  function addPlayer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim() || !position.trim() || !country.trim() || !skill.trim()) return

    const newPlayer: Player = {
      id: crypto.randomUUID(),
      name: name.trim(),
      position: position.trim(),
      country: country.trim(),
      favoriteSkill: skill.trim(),
    }
    setPlayers([...players, newPlayer])
    setName('')
    setPosition('')
    setCountry('')
    setSkill('')
  }

  function removePlayer(id: string) {
    setPlayers(players.filter((player) => player.id !== id))
  }

  function resetPlayers() {
    setPlayers(starterPlayers)
  }

  return (
    <main className="container content-page">
      <PageHeader label="MY DREAM TEAM" title="Favorite Soccer Players" subtitle="Add a player to my list, or remove someone from the table. Changes stay saved in this browser." />
      <section className="white-panel mb-4">
        <h2 className="panel-title">Add a player</h2>
        <form onSubmit={addPlayer}>
          <div className="row g-3 align-items-end">
            <div className="col-lg-3 col-sm-6">
              <label htmlFor="playerName" className="form-label">Player name</label>
              <input id="playerName" className="form-control" placeholder="e.g. Lionel Messi" value={name} onChange={e => setName(e.target.value)} required maxLength={60} />
            </div>
            <div className="col-lg-2 col-sm-6">
              <label htmlFor="position" className="form-label">Position</label>
              <select id="position" className="form-select" value={position} onChange={e => setPosition(e.target.value)} required>
                <option value="">Choose</option>
                <option>Goalkeeper</option><option>Defender</option><option>Midfielder</option><option>Forward</option><option>Striker</option>
              </select>
            </div>
            <div className="col-lg-3 col-sm-6">
              <label htmlFor="country" className="form-label">Country</label>
              <input id="country" className="form-control" placeholder="e.g. Argentina" value={country} onChange={e => setCountry(e.target.value)} required maxLength={40} />
            </div>
            <div className="col-lg-2 col-sm-6">
              <label htmlFor="skill" className="form-label">Best skill</label>
              <input id="skill" className="form-control" placeholder="e.g. Passing" value={skill} onChange={e => setSkill(e.target.value)} required maxLength={40} />
            </div>
            <div className="col-lg-2 col-12">
              <button className="btn btn-success w-100" type="submit">+ Add Player</button>
            </div>
          </div>
        </form>
      </section>
      <section className="white-panel">
        <div className="d-flex justify-content-between align-items-center gap-2 flex-wrap mb-3">
          <h2 className="panel-title m-0">Players <span className="small-count">{players.length}</span></h2>
          <button type="button" className="btn btn-sm btn-outline-secondary" onClick={resetPlayers}>Reset sample list</button>
        </div>
        <PlayerTable players={players} onRemove={removePlayer} />
      </section>
    </main>
  )
}

export default Players
