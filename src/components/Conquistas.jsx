import ConquistaCard from "./ConquistaCard"
import { conquistas } from "@/data"

export default function Conquistas() {
  return (
    <section id="conquistas" className="bg-white px-[5%] py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-6xl font-semibold tracking-tighter text-black">
          Nossas conquistas.
        </h2>
        <p className="mt-3 text-lg text-neutral-500">Momentos que fizeram a Estrela brilhar.</p>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {conquistas.map((c) => (
            <ConquistaCard key={c.ano + c.titulo} {...c} />
          ))}
        </div>
      </div>
    </section>
  )
}
