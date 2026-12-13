import type { Story } from '../types'
import stadiumPhoto from '../assets/stadium.webp'
import championsLeaguePhoto from '../assets/champions-league.webp'
import worldCupPhoto from '../assets/world-cup.webp'

// These are evergreen soccer topics, not live news headlines.
// The photos are local files supplied for the class project.
export const stories: Story[] = [
  {
    id: 1,
    tag: 'TRAINING',
    title: 'Why practice matters',
    description: 'Regular practice improves ball control, passing, and confidence. Even the best players keep working on the basics every day.',
    image: stadiumPhoto,
    imageAlt: 'Soccer stadium viewed from above',
  },
  {
    id: 2,
    tag: 'TEAMWORK',
    title: 'Eleven players, one goal',
    description: 'Soccer requires everyone to communicate and work together. A great pass or a strong defensive play can matter as much as a goal.',
    image: championsLeaguePhoto,
    imageAlt: 'UEFA Champions League trophy on a soccer field',
  },
  {
    id: 3,
    tag: 'BIG DREAMS',
    title: 'The dream of the World Cup',
    description: 'The World Cup inspires young fans around the world. One of my favorite parts of soccer is seeing national teams compete for their countries.',
    image: worldCupPhoto,
    imageAlt: 'FIFA World Cup trophy',
  },
]
