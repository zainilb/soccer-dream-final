import type { Player } from '../types'
import messiPhoto from '../assets/messi.webp'
import ronaldoPhoto from '../assets/ronaldo.webp'
import mbappePhoto from '../assets/mbappe.webp'
import haalandPhoto from '../assets/haaland.webp'
import neymarPhoto from '../assets/neymar.webp'
import soccerBallPhoto from '../assets/football.webp'

type PlayerTableProps = {
  players: Player[]
  onRemove: (id: string) => void
}

// This function chooses the uploaded photo for each sample player.
// New players added through the form use a soccer ball as their picture.
function getPlayerPhoto(name: string): string {
  const key = name.trim().toLowerCase()
  if (key.includes('messi')) return messiPhoto
  if (key.includes('ronaldo')) return ronaldoPhoto
  if (key.includes('mbapp')) return mbappePhoto
  if (key.includes('haaland')) return haalandPhoto
  if (key.includes('neymar')) return neymarPhoto
  return soccerBallPhoto
}

function PlayerTable({ players, onRemove }: PlayerTableProps) {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle mb-0">
        <thead className="table-head">
          <tr>
            <th scope="col">Player</th>
            <th scope="col">Position</th>
            <th scope="col">Country</th>
            <th scope="col">Best skill</th>
            <th scope="col" className="text-end">Action</th>
          </tr>
        </thead>
        <tbody>
          {players.map((player) => (
            <tr key={player.id}>
              <td className="player-name">
                <div className="player-cell">
                  <img className="player-photo" src={getPlayerPhoto(player.name)} alt={`${player.name} photo`} />
                  <span>{player.name}</span>
                </div>
              </td>
              <td>{player.position}</td>
              <td>{player.country}</td>
              <td>{player.favoriteSkill}</td>
              <td className="text-end">
                <button className="btn btn-sm btn-outline-danger" type="button" onClick={() => onRemove(player.id)} aria-label={`Remove ${player.name}`}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
          {players.length === 0 && (
            <tr><td colSpan={5} className="py-4 text-center text-secondary">No players yet. Add your first player above!</td></tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default PlayerTable
