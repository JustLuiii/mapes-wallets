import { useState } from "react";
import Reveal from "../Reveal";
import Lightbox from "../Lightbox";
import img1 from "../../assets/images/unnamed.jpg";
import img2 from "../../assets/images/unnamed-4.jpg";
import img3 from "../../assets/images/unnamed-5.jpg";
import img4 from "../../assets/images/unnamed-6.jpg";
import img5 from "../../assets/images/unnamed-2.jpg";

const IMAGES = [
  { src: img1, alt: "Billetera negra con tarjetas sobre teclado" },
  { src: img2, alt: "Billetera en el bolsillo de un jean" },
  { src: img3, alt: "Billetera sostenida en la mano" },
  { src: img4, alt: "Billetera sobre el trackpad de una laptop" },
  { src: img5, alt: "Billetera gris titanio en un auto" },
];

export default function Gallery() {
  const [index, setIndex] = useState(null);

  return (
    <section className="section container">
      <Reveal className="section-head">
        <h2>@MAPES_WALLETS</h2>
        <p>Así se ve en la vida real. Toca una foto para ampliarla.</p>
      </Reveal>
      <div className="gallery">
        {IMAGES.map((img, i) => (
          <Reveal key={img.src} delay={i * 0.08} className="gallery-item">
            <button onClick={() => setIndex(i)} aria-label={`Ampliar: ${img.alt}`}>
              <img src={img.src} alt={img.alt} loading="lazy" width="1000" height="1000" />
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox images={IMAGES} index={index} onChange={setIndex} onClose={() => setIndex(null)} />
    </section>
  );
}
