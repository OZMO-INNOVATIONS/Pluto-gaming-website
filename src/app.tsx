import { useState } from "react";

import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { JoinModal, TrailerModal } from "@/components/modals";
import { Navbar } from "@/components/navbar";
import { Realms } from "@/components/realms";
import { Story } from "@/components/story";

const App = () => {
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [trailerIndex, setTrailerIndex] = useState(1);
  const [modalMode, setModalMode] = useState<"join" | "prologue" | null>(null);

  const openTrailer = (index = 1) => {
    setTrailerIndex(index);
    setTrailerOpen(true);
  };

  return (
    <div className="relative min-h-screen w-screen overflow-x-hidden">
      <Navbar onOpenJoin={() => setModalMode("join")} />

      <main>
        <Hero onWatchTrailer={openTrailer} />
        <About />
        <Features onOpenJoin={() => setModalMode("join")} />
        <Realms onOpenJoin={() => setModalMode("join")} />
        <Story onOpenPrologue={() => setModalMode("prologue")} />
        <Contact onOpenJoin={() => setModalMode("join")} />
      </main>

      <Footer />

      <TrailerModal
        isOpen={trailerOpen}
        onClose={() => setTrailerOpen(false)}
        initialIndex={trailerIndex}
      />

      <JoinModal
        isOpen={modalMode !== null}
        onClose={() => setModalMode(null)}
        mode={modalMode ?? "join"}
      />
    </div>
  );
};

export default App;
