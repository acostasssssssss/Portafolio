import { SceneCanvas } from './presentation/components/canvas/SceneCanvas';
import { AboutOverlay } from './presentation/components/ui/AboutOverlay';
import { ContactOverlay } from './presentation/components/ui/ContactOverlay';
import { Loader } from './presentation/components/ui/Loader';
import { MilestoneModal } from './presentation/components/ui/MilestoneModal';
import { Navbar } from './presentation/components/ui/Navbar';
import { NavigationControls } from './presentation/components/ui/NavigationControls';
import { ProjectModal } from './presentation/components/ui/ProjectModal';

export function App() {
  return (
    <div className="relative w-screen h-screen bg-graphite overflow-hidden">
      <SceneCanvas />
      <Navbar />
      <AboutOverlay />
      <ContactOverlay />
      <NavigationControls />
      <ProjectModal />
      <MilestoneModal />
      <Loader />
    </div>
  );
}

export default App;
