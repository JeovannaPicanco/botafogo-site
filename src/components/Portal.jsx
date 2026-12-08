import { motion, useTransform } from "motion/react"
import Estrela from "./Estrela"

export default function Portal({ p }) {
  const scale = useTransform(p, (v) => 80 ** Math.min(Math.max((v - 0.1) / 0.23, 0), 1))
  const opacity = useTransform(p, [0.28, 0.34], [1, 0])

  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-0 flex items-center justify-center bg-black mix-blend-multiply"
    >
      <motion.div style={{ scale }} className="mt-[14vh] origin-[50%_55%] text-white">
        <Estrela className="h-[44vmin] w-[44vmin]" />
      </motion.div>
    </motion.div>
  )
}
