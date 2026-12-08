import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Animar from "@/components/Animar";
import { titulos } from "@/lib/dados";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return titulos.map((t) => ({ slug: t.slug }));
}

export default async function TituloPage({ params }: Props) {
  const { slug } = await params;
  const titulo = titulos.find((t) => t.slug === slug);
  if (!titulo) notFound();

  return (
    <main className="min-h-screen bg-black text-white pt-32 pb-20 px-6">
      <Animar de={{ opacity: 0, y: 60 }}>
        <div className="max-w-4xl mx-auto">
          <Link href="/#titulos" className="text-zinc-400 hover:text-white">
            ← Voltar
          </Link>
          <div className="relative h-96 mt-6 rounded-xl overflow-hidden">
            <Image
              src={titulo.foto}
              alt={titulo.nome}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <h1 className="text-6xl font-black mt-8">
            {titulo.nome} {titulo.ano}
          </h1>
          <p className="text-zinc-400 mt-2">{titulo.local}</p>
          <p className="text-xl mt-6">{titulo.resumo}</p>
        </div>
      </Animar>
    </main>
  );
}
