import { ConnectedPrinter } from "./components/page/connected-printer";
import { ConnectionType } from "./components/page/connection-type";
import { TitleSection } from "./components/page/title-section";

function App() {
  return (
    <section className="w-dvw h-dvh flex flex-col gap-4 items-center justify-center p-3">
      <TitleSection />
      <ConnectionType />
      <ConnectedPrinter />
    </section>
  );
}

export default App;
