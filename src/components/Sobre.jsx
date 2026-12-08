import { Button } from "@/components/ui/button"

export default function Sobre() {
  return (
    <section id="sobre" className="bg-neutral-100 px-[5%] py-28 text-black">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] text-neutral-500">
            BOTAFOGO DE FUTEBOL E REGATAS
          </p>
          <h2 className="mt-6 text-7xl leading-none font-semibold tracking-tighter">
            Preto e branco.<br />Glorioso.
          </h2>
        </div>
        <div className="flex flex-col justify-end gap-6 text-lg text-neutral-600">
          <p>Nascido das regatas de 1894 e do futebol de 1904, o Botafogo se tornou um só
            em 1942. De General Severiano ao Estádio Nilton Santos, a Estrela Solitária
            revelou Garrincha, Nilton Santos e gerações que fizeram história no Brasil
            e no mundo.</p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" onClick={() => (window.location.href = "#conquistas")}>
              Ver as conquistas
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
