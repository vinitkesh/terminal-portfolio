import { useCallback, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import BootScreen from './components/BootScreen';
import HomePage from './pages/HomePage';
import SkillsRoute from './pages/SkillsRoute';

function App() {
  const [isBooting, setIsBooting] = useState(true);

  const finishBoot = useCallback(() => {
    setIsBooting(false);
  }, []);

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/skills" element={<SkillsRoute />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {isBooting && <BootScreen onComplete={finishBoot} />}
    </>
  );
}

export default App;
