import { useState } from "react";
import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { MobileBar, Rail } from "./components/Layout";
import { Letture } from "./components/Letture";
import { Notes } from "./components/Notes";
import { Projects } from "./components/Projects";
import { Stack } from "./components/Stack";

export default function App() {
  const [collapsed] = useState(false);

  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Rail collapsed={collapsed} />
      <MobileBar />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Notes />
        <Stack />
        <Letture />
      </main>
      <Footer />
    </div>
  );
}
