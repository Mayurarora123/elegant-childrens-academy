import { GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { school } from '../data/school'

export default function Logo() {
  return (
    <Link className="logo" to="/" aria-label="Elegant Children's Academy home">
      <span className="logo-mark"><GraduationCap size={27} /></span>
      <span><strong>{school.name}</strong><small>{school.tagline}</small></span>
    </Link>
  )
}
