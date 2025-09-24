import { useState } from "react";
import "./App.css";
import Preloader from "./components/Preloader";
import PreHeader from "./components/PreHeader";
import Header from "./components/Header";
import Hero from "./components/Hero";

function App() {
  return (
    <>
      <Preloader />
      <PreHeader />
      <Header />
      <Hero />
    </>
  );
}

export default App;
