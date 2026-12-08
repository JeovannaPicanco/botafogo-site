import { idolos } from "@/data"

export default function Idolos() {
  return (
    <section className="bg-neutral-100 px-[5%] pb-20">
      <div className="mx-auto max-w-6xl border-t border-black/15 pt-12">
        <p className="text-sm font-semibold tracking-[0.2em] text-neutral-500">ÍDOLOS</p>
        <div className="mt-6 flex flex-wrap justify-between gap-8">
          {idolos.map((nome) => (
            <span
              key={nome}
              className="text-3xl font-bold text-black/30 transition hover:text-black"
            >
              {nome}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
