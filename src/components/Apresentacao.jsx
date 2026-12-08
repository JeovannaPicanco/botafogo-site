import { useRef } from "react"
import { useScroll } from "motion/react"
import Cena from "./Cena"
import Portal from "./Portal"
import Abertura from "./Abertura"
import Mensagem from "./Mensagem"
import { cenas, mensagens } from "@/data"

export default function Apresentacao() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] })

  return (
    <section ref={ref} id="inicio" className="relative h-[540vh] bg-black">
      <div className="sticky top-0 isolate h-screen overflow-hidden">
        {cenas.map((cena) => (
          <Cena key={cena.src} cena={cena} p={p} />
        ))}
        <Portal p={p} />
        <Abertura p={p} />
        {mensagens.map((m) => (
          <Mensagem key={m.titulo} p={p} {...m} />
        ))}
      </div>
    </section>
  )
}
