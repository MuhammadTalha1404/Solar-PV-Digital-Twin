import Header from "./components/Header";
import SimulationSection from "./components/SimulationSection";
import MLModelsSection from "./components/MLModelsSection";
import DataExplorerSection from "./components/DataExplorerSection";
import PresentationSection from "./components/PresentationSection";
import ContributorsSection from "./components/ContributorsSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Header />
      <SimulationSection />
      <MLModelsSection />
      <DataExplorerSection />
      <PresentationSection />
      <ContributorsSection />
    </main>
  );
}