import { motion } from 'framer-motion'

export default function PageHero({eyebrow,title,text}) {
 return <section className="page-hero"><div className="container"><motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}}><span className="eyebrow light">{eyebrow}</span><h1>{title}</h1><p>{text}</p></motion.div></div></section>
}
