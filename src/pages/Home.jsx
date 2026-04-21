import React from 'react';
import Hero from '../components/Hero';
import Clients from '../components/Clients';
import Features from '../components/Features';
import About from '../components/About';
import Unforgettable from '../components/Unforgettable';
import FAQ from '../components/FAQ';
import Testimonials from '../components/Testimonials';
import ProblemSolution from '../components/ProblemSolution';
import FinalCTA from '../components/FinalCTA';

const Home = () => {
  return (
    <>
      <Hero />
      <ProblemSolution />
      <Features />
      <Clients />
      <Testimonials />
      <FAQ />
      <About />
      <Unforgettable />
      <FinalCTA />
    </>
  );
};

export default Home;
