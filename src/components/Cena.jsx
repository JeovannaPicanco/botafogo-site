import { motion, useTransform } from "motion/react"

export default function Cena({ cena, p }) {
  const { entra } = cena
  const opacity = useTransform(p, [entra, entra + 0.11], [entra === 0 ? 1 : 0, 1])
  const scale = useTransform(p, [entra, entra + 0.24], [1.12, 1])

  return (
    <motion.figure style={{ opacity }} className="absolute inset-0">
      <motion.img
        style={{ scale }}
        src={cena.src}
        alt={cena.legenda}
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/20 to-black/60" />
      <figcaption className="absolute bottom-8 left-[5%] text-sm text-white/90">
        {cena.legenda}
      </figcaption>
    </motion.figure>
  )
}
