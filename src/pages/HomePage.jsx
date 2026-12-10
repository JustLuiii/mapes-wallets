import Hero, { Ticker } from "../components/home/Hero";
import Showcase, { Features } from "../components/home/Showcase";
import WalletDemo from "../components/home/WalletDemo";
import Gallery from "../components/home/Gallery";
import Faq from "../components/home/Faq";
import Reveal from "../components/Reveal";
import MapEmbed, { MAP_LINK } from "../components/MapEmbed";
import { CONFIG } from "../data/config";
import "../components/home/Home.css";

export default function HomePage() {
  return (
    <>
      <Ticker />
      <Hero />
      <Showcase />
      <Features />
      <WalletDemo />
      <Gallery />
      <Faq />
      <section className="section container location" id="ubicacion">
        <Reveal>
          <p className="eyebrow">Visítanos</p>
          <h2>Ubicación</h2>
          <p>{CONFIG.location.label}.<br />{CONFIG.location.hours}</p>
          <a className="btn btn-ghost" href={MAP_LINK} target="_blank" rel="noopener noreferrer">Abrir en el mapa</a>
        </Reveal>
        <Reveal delay={0.1}><MapEmbed /></Reveal>
      </section>
    </>
  );
}
