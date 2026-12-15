import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { MobileBar, Rail } from "./components/Layout";
import { Letture } from "./components/Letture";
import { Notes } from "./components/Notes";
import { Projects } from "./components/Projects";
import { Stack } from "./components/Stack";

export default function App() {
  return (
    <div className="max-w-[var(--space-page-max)] mx-auto p-[var(--space-section-y)_var(--space-container-padding)]">
      <a
        className="absolute left-[-9999px] top-auto w-[1px] h-[1px] overflow-hidden"
        href="#main"
      >
        Skip to content
      </a>

      {/* Desktop: sidebar rail on right */}
      <div className="grid grid-cols-[1fr_var(--space-rail-width)] gap-0">
        <main id="main" className="max-w-[var(--space-content-max)]">
          <Hero />
          <About />
          <Projects />
          <Notes />
          <Stack />
          <Letture />
        </main>
        <Rail />
      </div>

      {/* Mobile: top nav bar + full-width main */}
      <MobileBar />
      <main id="main" className="max-w-[var(--space-content-max)]">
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
