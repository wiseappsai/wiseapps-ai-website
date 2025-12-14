import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useMemo, useState } from 'react'
import clsx from 'clsx'

const createNodes = (count = 14) =>
  Array.from({ length: count }, (_, index) => ({
    id: index,
    x: Math.random(),
    y: Math.random(),
    size: 4 + Math.random() * 10,
    delay: Math.random() * 2,
  }))

const NeuralField = ({ className }) => {
  const [nodes] = useState(() => createNodes())
  const connections = useMemo(
    () =>
      nodes.map((node, index) => {
        const target = nodes[(index + 4) % nodes.length]
        return { from: node, to: target, id: `${node.id}-${target.id}` }
      }),
    [nodes],
  )

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 30, mass: 0.8 })
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 30, mass: 0.8 })
  const glowX = useTransform(smoothX, (value) => `${(value * 100).toFixed(1)}%`)
  const glowY = useTransform(smoothY, (value) => `${(value * 100).toFixed(1)}%`)
  const glowBackground = useMotionTemplate`radial-gradient(circle at ${glowX} ${glowY}, rgba(43,192,249,0.5), rgba(252,96,118,0.08) 55%)`

  const handlePointer = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    mouseX.set(Math.min(Math.max(x, 0), 1))
    mouseY.set(Math.min(Math.max(y, 0), 1))
  }

  const resetPointer = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  const width = 640
  const height = 400

  return (
    <div
      className={clsx(
        'relative h-[420px] w-full overflow-hidden rounded-[32px] border border-white/40 bg-slate-900 text-white shadow-soft dark:border-white/5',
        className,
      )}
      onPointerMove={handlePointer}
      onPointerLeave={resetPointer}
    >
      <motion.div
        className="absolute inset-0"
        style={{ backgroundImage: glowBackground }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 via-slate-900/60 to-brand-pink/20" />
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at 20% 20%, rgba(43,192,249,0.25), transparent 45%)',
            'radial-gradient(circle at 80% 30%, rgba(252,96,118,0.2), transparent 50%)',
            'radial-gradient(circle at 50% 80%, rgba(43,192,249,0.25), transparent 40%)',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      />
      <svg viewBox={`0 0 ${width} ${height}`} className="relative z-10 h-full w-full">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2BC0F9" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FC6076" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        {connections.map((connection) => {
          const x1 = connection.from.x * width
          const y1 = connection.from.y * height
          const x2 = connection.to.x * width
          const y2 = connection.to.y * height
          return (
            <motion.line
              key={connection.id}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="url(#lineGradient)"
              strokeWidth="1.5"
              strokeOpacity="0.4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: [0.1, 1] }}
              transition={{ duration: 3, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: connection.from.delay }}
            />
          )
        })}
        {nodes.map((node) => {
          const cx = node.x * width
          const cy = node.y * height
          return (
            <motion.circle
              key={node.id}
              cx={cx}
              cy={cy}
              r={node.size}
              fill="white"
              fillOpacity="0.9"
              initial={{ scale: 0.8, opacity: 0.4 }}
              animate={{ scale: [0.85, 1.2, 0.9], opacity: [0.4, 0.9, 0.5] }}
              transition={{ duration: 4 + node.delay, repeat: Infinity, ease: 'easeInOut', delay: node.delay }}
            />
          )
        })}
      </svg>
      <div className="pointer-events-none absolute inset-0 rounded-[32px] border border-white/20" />
    </div>
  )
}

export default NeuralField
