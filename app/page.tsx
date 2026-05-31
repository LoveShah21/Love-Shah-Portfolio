import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import ConcurrencyVisualizer from '@/components/ConcurrencyVisualizer'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="relative bg-black animate-fadeIn">
      <div id="home"><Hero /></div>
      <div id="about"><About /></div>
      <div id="skills"><Skills /></div>
      <div id="experience"><Experience /></div>
      <div id="projects"><Projects /></div>
      <div id="playground"><ConcurrencyVisualizer /></div>
      <div id="contact"><Footer /></div>
    </main>
  )
}
