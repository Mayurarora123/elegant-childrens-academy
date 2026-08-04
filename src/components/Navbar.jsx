import { Menu, Phone, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navItems, school } from '../data/school'
import Logo from './Logo'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="topbar"><div className="container topbar-inner"><span>Admissions open for {school.admissionYear}</span><a href={`tel:${school.phone}`}><Phone size={15}/>{school.phone}</a></div></div>
      <nav className="container navbar">
        <Logo />
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {navItems.map(item => <NavLink key={item.path} onClick={() => setOpen(false)} to={item.path} className={({isActive}) => isActive ? 'active' : ''}>{item.label}</NavLink>)}
          <NavLink className="nav-apply" onClick={() => setOpen(false)} to="/admissions">Apply Now</NavLink>
        </div>
      </nav>
    </header>
  )
}
