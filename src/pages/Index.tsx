import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CompetitiveProgramming from "@/components/CompetitiveProgramming";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import WritingPreview from "@/components/WritingPreview";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#121417]">
      <Navbar />
      <main>
        <Hero />
        <CompetitiveProgramming />
        <Projects />
        <About />
        <Skills />
        <WritingPreview />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
