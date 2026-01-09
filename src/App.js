import React from 'react'
import './App.css';
import Navbar from './Component/Navbar/Navbar';
import Header from './Component/Header/header'
import SimpleSlider from './Component/Carousel/SimpleSlider'
import Icons from './Component/Icons/Icon'
import Card from './Component/Card/Card'
import Game from './Component/Game/Game'
import Business from './Component/Business/Business';
import Copilot from './Component/Copilot/Copilot';
import Header2 from './Component/Header2/Header2';
import Microsoft from './Component/Microsoft/Microsoft';
import Footer from './Component/Footer/Footer'
function App() {
  return (
    <div className="App">
      <Navbar />
      <SimpleSlider />
      {/* <Header /> */}
      <Icons />
      <Card />
      <Game />
      <Business />
      <Copilot />
      <Header2 />
      <Microsoft />
      <Footer />
    </div>
  );
}

export default App;
