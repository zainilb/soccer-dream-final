// TypeScript describes what information each soccer player needs.
export type Player = {
  id: string
  name: string
  position: string
  country: string
  favoriteSkill: string
}

export type Story = {
  id: number
  tag: string
  title: string
  description: string
  image: string
  imageAlt: string
}
