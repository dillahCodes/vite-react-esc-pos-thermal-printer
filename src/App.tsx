import { ConnectedPrinter } from "./components/page/connected-printer";
import { ConnectionType } from "./components/page/connection-type";
import { FooterSection } from "./components/page/footer-section";
import { NoteSection } from "./components/page/note-section";
import { TitleSection } from "./components/page/title-section";

function App() {
  return (
    <section className="w-dvw h-dvh flex flex-col gap-4 items-center justify-center p-3">
      <TitleSection />
      <NoteSection />
      <ConnectionType />
      <ConnectedPrinter />
      <FooterSection />
    </section>
  );
}

export default App;
