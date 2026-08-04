import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ScrollTop from './components/ScrollTop'
import WhatsApp from './components/WhatsApp'
import About from './pages/About'
import Academics from './pages/Academics'
import Admissions from './pages/Admissions'
import Contact from './pages/Contact'
import Facilities from './pages/Facilities'
import Gallery from './pages/Gallery'
import Home from './pages/Home'

export default function App(){return <><ScrollTop/><Navbar/><main><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/academics" element={<Academics/>}/><Route path="/facilities" element={<Facilities/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/admissions" element={<Admissions/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></main><Footer/><WhatsApp/></>}
