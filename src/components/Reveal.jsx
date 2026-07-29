import { motion } from 'framer-motion'

const variants = {
  up: { y: 48, opacity: 0 },
  down: { y: -48, opacity: 0 },
  left: { x: 48, opacity: 0 },
  right: { x: -48, opacity: 0 },
  scale: { scale: 0.9, opacity: 0 },
  none: { opacity: 0 },
}

export default function Reveal({ children, direction = 'up', delay = 0, duration = 0.8, className, once = true, amount = 0.3, ...rest }) {
  return (
    <motion.div
      className={className}
      initial={variants[direction]}
      whileInView={{ y: 0, x: 0, scale: 1, opacity: 1 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export function Stagger({ children, className, staggerDelay = 0.1, once = true, amount = 0.2 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: staggerDelay } } }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className, direction = 'up', ...rest }) {
  return (
    <motion.div
      className={className}
      variants={{ hidden: variants[direction], show: { y: 0, x: 0, scale: 1, opacity: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } } }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
