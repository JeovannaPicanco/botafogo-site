import Navbar from "@/components/Navbar"
import Apresentacao from "@/components/Apresentacao"
import Sobre from "@/components/Sobre"
import Idolos from "@/components/Idolos"
import Conquistas from "@/components/Conquistas"
import Footer from "@/components/Footer"

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Apresentacao />
        <Sobre />
        <Idolos />
        <Conquistas />
      </main>
      <Footer />
    </>
  )
}
