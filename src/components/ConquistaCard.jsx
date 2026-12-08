import { Card, CardContent } from "@/components/ui/card"
import Estrela from "./Estrela"

export default function ConquistaCard({ ano, titulo, detalhe }) {
  return (
    <Card className="group gap-0 overflow-hidden rounded-2xl border-0 pt-0 shadow-lg">
      <div className="relative flex h-56 items-end overflow-hidden bg-black p-6">
        <Estrela className="absolute -top-6 -right-6 h-44 w-44 text-white/10 transition duration-700 group-hover:scale-110 group-hover:rotate-12 group-hover:text-white/20" />
        <span className="text-8xl leading-none font-semibold tracking-tighter text-white">
          {ano}
        </span>
      </div>
      <CardContent className="pt-6">
        <p className="text-3xl font-semibold tracking-tighter text-black">{titulo}</p>
        <p className="mt-1 text-neutral-500">{detalhe}</p>
      </CardContent>
    </Card>
  )
}
