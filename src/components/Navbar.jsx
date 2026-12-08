import Estrela from "./Estrela"

export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-black/70 text-white backdrop-blur-md">
      <nav className="flex h-16 items-center justify-between px-[5%]">
        <a href="#inicio" className="flex items-center gap-4">
          <span className="flex items-center gap-2 text-2xl font-bold tracking-tight">
            <Estrela className="h-5 w-5" />
            BOTAFOGO
          </span>
          <span className="hidden border-l border-white/20 pl-4 text-sm text-white/80 sm:block">
            Estrela Solitária
          </span>
        </a>
        <div className="flex gap-8 text-sm text-white/70">
          <a href="#sobre" className="transition hover:text-white">
            O clube
          </a>
          <a href="#conquistas" className="transition hover:text-white">
            Conquistas ↓
          </a>
        </div>
      </nav>
    </header>
  )
}
