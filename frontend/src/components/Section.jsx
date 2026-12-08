import { motion } from 'motion/react'

// revealAt: how much of the section must be on screen before it fades in (0 to 1)
function Section({ id, label, title, revealAt = 0.15, children }) {
  return (
    <motion.section
      id={id}
      className="section"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: revealAt }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container">
        {label && <p className="section__label">{label}</p>}
        {title && <h2>{title}</h2>}
        {children}
      </div>
    </motion.section>
  )
}

export default Section