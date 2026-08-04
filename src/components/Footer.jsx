import { Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { navItems, school } from '../data/school'
import Logo from './Logo'

export default function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div><Logo/><p>A warm, values-led learning community helping children build knowledge, confidence and character.</p></div>
      <div><h4>Explore</h4>{navItems.slice(1,6).map(i=><Link key={i.path} to={i.path}>{i.label}</Link>)}</div>
      <div><h4>Contact</h4><p><MapPin size={17}/>{school.address}</p><p><Phone size={17}/>{school.phone}</p><p><Mail size={17}/>{school.email}</p><p><Clock3 size={17}/>{school.hours}</p></div>
    </div>
    <div className="footer-bottom"><div className="container">© {new Date().getFullYear()} {school.name}. All rights reserved.</div></div>
  </footer>
}
