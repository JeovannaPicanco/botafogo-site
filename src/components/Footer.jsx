import Estrela from "./Estrela"
import { creditos } from "@/data"

export default function Footer() {
  return (
    <footer className="bg-black px-[5%] py-14 text-neutral-400">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 md:flex-row">
        <div>
          <p className="flex items-center gap-2 text-3xl font-bold text-white">
            <Estrela className="h-6 w-6" />
            BOTAFOGO
          </p>
          <p className="mt-2 text-sm">Botafogo de Futebol e Regatas · Rio de Janeiro</p>
          <p className="mt-1 text-xs text-neutral-600">
            Projeto de fã, sem vínculo oficial com o clube.
          </p>
          <p className="mt-1 text-xs text-neutral-600">
            Fotos via Wikimedia Commons:{" "}
            {creditos.map((c, i) => (
              <span key={c.url}>
                {i > 0 && " · "}
                <a href={c.url} target="_blank" rel="noreferrer" className="hover:text-white">
                  {c.autor} ({c.licenca})
                </a>
              </span>
            ))}
          </p>
        </div>
        <a href="#inicio" className="hover:text-white">
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  )
}
