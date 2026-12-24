'use client';

import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';

export default function SignalCheck() {
  const [choice, setChoice] = useState(null);
  const box = useRef(null);
  const opened = useRef(false);
  const followed = useRef(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        track('OCTA lesson viewed');
      }
    }, { threshold: 0.25 });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={box} id="octa-signal" aria-labelledby="signal-title"
      style={{ borderBlock: '1px solid var(--line)', paddingBlock: 24, marginBlock: 32, scrollMarginTop: 100 }}>
      <div className="eyebrow">Image interpretation · 01</div>
      <h2 id="signal-title">How would you report this dark patch on OCTA?</h2>
      <figure style={{ margin: '16px 0' }}>
        <svg viewBox="0 0 480 160" width="100%" role="img" aria-label="Schematic of a branching signal map with a dark area inside the dashed circle on the right.">
          <rect width="480" height="160" fill="#11181c"/>
          <g fill="none" stroke="#e2e5dd" strokeLinecap="round">
            <path strokeWidth="5" d="M0 90 Q60 60 135 86 T265 81 Q310 59 350 76 T480 48"/>
            <path strokeWidth="3" d="M52 76Q95 60 117 0 M87 78Q137 133 187 160 M174 94Q216 65 221 0 M232 92Q253 137 295 160 M277 76Q313 50 315 0 M396 80Q406 118 480 145 M418 77Q430 48 480 26"/>
            <path strokeWidth="1.6" d="M0 10Q45 12 81 55 M0 42L42 25 M16 84Q50 112 39 160 M44 127L102 160 M111 107L90 160 M103 33L155 0 M132 85Q125 54 164 30L171 0 M142 49L209 53 M154 141L237 103 M205 118L221 160 M219 22L281 0 M204 62L274 33L309 40 M270 143L301 99 M313 26L372 0 M420 72L385 0 M406 44L454 0 M429 120L392 160 M480 93L433 122"/>
          </g>
          <circle cx="348" cy="84" r="38" fill="#11181c"/>
          <circle cx="348" cy="84" r="46" fill="none" stroke="#ffab87" strokeDasharray="5 4" strokeWidth="2"/>
        </svg>
        <figcaption>Teaching schematic · No patient data. Look inside the circle.</figcaption>
      </figure>
      <p>You’re presenting this image on rounds. Which statement can you support from the map alone?</p>
      {['Blood flow has stopped in this region.', 'The OCTA signal is reduced here. The cause is uncertain.', 'A shadow caused the dark patch.'].map((label, index) => (
        <button key={label} type="button" aria-pressed={choice === index}
          style={{ display: 'block', textAlign: 'left', width: '100%', marginBottom: 8, padding: '14px 16px', font: '500 16px/1.5 var(--sans)', cursor: 'pointer', border: '1px solid #767676', background: choice === index ? '#11181c' : '#fff', color: choice === index ? '#fff' : '#11181c' }}
          onClick={() => {
            setChoice(index);
            if (!opened.current) {
              opened.current = true;
              track('OCTA explanation revealed');
            }
          }}>{label}</button>
      ))}
      <div role="status" aria-live="polite" aria-atomic="true">
        {choice !== null && <p><strong>{['What if the flow is too slow to detect?', 'Exactly. You described what you can see and left the cause open.', 'What would you check to confirm shadowing?'][choice]}</strong> Reduced OCTA signal can reflect reduced perfusion, flow below the detection threshold or a blocked signal. Check the corresponding structural OCT scan, layer boundaries and image quality before assigning a cause.</p>}
      </div>
      {choice !== null && <div>
        <p>In a study of 406 trial images, 217 had severe artifacts affecting measurement reliability. That finding describes the study sample and cannot establish the cause of any one dark region.</p>
        <p><a style={{ textDecoration: 'underline' }} href="https://pubmed.ncbi.nlm.nih.gov/39894444/">Expert consensus on OCTA terminology</a> · <a style={{ textDecoration: 'underline' }} href="https://pubmed.ncbi.nlm.nih.gov/31804666/">OCTA artifact study</a></p>
        <a style={{ textDecoration: 'underline', fontWeight: 600 }} href="/article/retinal-imaging-artifacts" onClick={() => {
          if (!followed.current) {
            followed.current = true;
            track('OCTA artifact guide clicked');
          }
        }}>Learn how to check for shadowing and motion artifacts →</a>
      </div>}
    </section>
  );
}
