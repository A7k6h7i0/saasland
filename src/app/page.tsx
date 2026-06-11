import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Features from "@/components/Features";
import BuiltForEveryone from "@/components/BuiltForEveryone";
import Testimonials from "@/components/Testimonials";
import Portfolio from "@/components/Portfolio";
import Integrations from "@/components/Integrations";
import Stats from "@/components/Stats";
import Team from "@/components/Team";
import Blog from "@/components/Blog";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Features />
        <BuiltForEveryone />
        <Testimonials />
        <Portfolio />
        <Integrations />
        <Stats />
        <Team />
        <Blog />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
