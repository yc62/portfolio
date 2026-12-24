import { Motion } from "@/components/motion/Motion";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { ResumeViewer } from "@/components/sections/ResumeViewer";
import { Work } from "@/components/sections/Work";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Work />
      <Contact />
      <ResumeViewer />
      <Motion />
    </main>
  );
}
