import { motion, useTransform } from "motion/react"

export default function Mensagem({ p, de, ate, antes, titulo, depois }) {
  const fica = ate === 1
  const opacity = useTransform(p, [de, de + 0.05, ate - 0.05, ate], [0, 1, 1, fica ? 1 : 0])
  const y = useTransform(p, [de, de + 0.06, ate - 0.06, ate], [35, 0, 0, fica ? 0 : -35])

  return (
    <motion.div
      style={{ opacity, y }}
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white"
    >
      {antes && <p className="mb-6 text-xl">{antes}</p>}
      <p className="max-w-5xl text-6xl leading-none font-semibold tracking-tighter md:text-8xl">
        {titulo}
      </p>
      {depois && <p className="mt-7 text-2xl">{depois}</p>}
    </motion.div>
  )
}
