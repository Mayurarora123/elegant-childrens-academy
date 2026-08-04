import { MessageCircle } from 'lucide-react'
import { school } from '../data/school'
export default function WhatsApp(){return <a className="whatsapp" href={`https://wa.me/${school.whatsapp}?text=Hello%20I%20would%20like%20to%20know%20more%20about%20admissions.`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/></a>}
