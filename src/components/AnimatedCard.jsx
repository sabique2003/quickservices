import { motion } from 'framer-motion'

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.09, ease: [0.4, 0, 0.2, 1] }
  })
}

/**
 * AnimatedCard — stagger-animated card wrapper
 * @param {number} index - for stagger delay
 * @param {string} className - additional class names
 * @param {object} style - additional styles
 */
export default function AnimatedCard({ children, index = 0, className = '', style = {} }) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={cardVariants}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}
