import React, { useState } from 'react';
import IntroMask from './components/IntroMask';
import useIntroAnimation from './Hooks/useIntroAnimation';
import LandingPage from './components/LandingPage';

const App = () => {

  const [showContent, setShowContent] = useState(false)
  useIntroAnimation(setShowContent);


  return (
    <>
    {!showContent && <IntroMask/> }
    {showContent && <LandingPage/>}
    </>
  )
}

export default App