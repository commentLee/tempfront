import { useState } from 'react';
import LandingPage from './components/LandingPage';
import Screen1_Preparation from './components/Screen1_Preparation';
import Screen2_StudioSetting from './components/Screen2_StudioSetting';
import Screen3_Capturing from './components/Screen3_Capturing';
import Screen4_Processing from './components/Screen4_Processing';
import Screen5_Result from './components/Screen5_Result';
import Layout from './components/Layout';

function App() {
  const [currentScreen, setCurrentScreen] = useState(0); // Start at 0 (Landing)
  const [userData, setUserData] = useState({
    theme: null, // 'human' or 'pet'
    uploadedImage: null,
    capturedImages: [],
    finalImage: null,
  });

  const nextScreen = () => setCurrentScreen(prev => prev + 1);
  const goToScreen = (screenNum) => setCurrentScreen(screenNum);

  const updateUserData = (key, value) => {
    setUserData(prev => ({ ...prev, [key]: value }));
  };

  // Render Landing Page without the Layout wrapper for full immersion
  if (currentScreen === 0) {
    return <LandingPage onStart={nextScreen} />;
  }

  return (
    <Layout currentScreen={currentScreen}>
      {currentScreen === 1 && (
        <Screen1_Preparation onNext={nextScreen} updateUserData={updateUserData} />
      )}
      {currentScreen === 2 && (
        <Screen2_StudioSetting onNext={nextScreen} userData={userData} updateUserData={updateUserData} />
      )}
      {currentScreen === 3 && (
        <Screen3_Capturing onNext={nextScreen} userData={userData} updateUserData={updateUserData} />
      )}
      {currentScreen === 4 && (
        <Screen4_Processing onNext={nextScreen} />
      )}
      {currentScreen === 5 && (
        <Screen5_Result onRestart={() => goToScreen(1)} userData={userData} />
      )}
    </Layout>
  );
}

export default App;
