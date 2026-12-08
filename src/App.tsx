import { MotionConfig } from 'framer-motion';
import { RoleTrackProvider } from './hooks/useActiveRoleTrack';
import { HomePage } from './pages/HomePage';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RoleTrackProvider>
        <HomePage />
      </RoleTrackProvider>
    </MotionConfig>
  );
}

export default App;
