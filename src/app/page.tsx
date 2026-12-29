import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Imaging } from "@/components/sections/Imaging";
import { ResumeViewer } from "@/components/sections/ResumeViewer";
import { Work } from "@/components/sections/Work";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Imaging />
      <Work />
      <About />
      <Contact />
      <ResumeViewer />
    </main>
  );
}
