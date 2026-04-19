import React from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Menu from './components/Menu.jsx';
import Slider from './components/Slider.jsx';
import Visit from './components/Visit.jsx';
import Footer from './components/Footer.jsx';
import Chat from './components/Chat.jsx';
import Tweaks from './components/Tweaks.jsx';
import { TweaksProvider } from './hooks/useTweaks.jsx';

export default function App() {
  const [chatOpen, setChatOpen] = React.useState(false);
  return (
    <TweaksProvider>
      <Nav />
      <Hero onOpenChat={() => setChatOpen(true)} />
      <Menu />
      <Slider />
      <Visit />
      <Footer />
      <Chat open={chatOpen} setOpen={setChatOpen} />
      <Tweaks />
    </TweaksProvider>
  );
}
