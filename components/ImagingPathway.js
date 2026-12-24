'use client';
import Link from 'next/link';
import { useState, useRef } from 'react';
import { track } from '@vercel/analytics';

const steps = [
  {slug:'oct-explained', title:'Understand structural OCT', question:'What does structural OCT primarily show?', options:['Cross-sectional retinal structure','Direct dye leakage','Visual field sensitivity'], answer:0, explanation:'Structural OCT uses reflected light to reconstruct cross-sectional tissue structure. It does not directly measure dye leakage or visual field sensitivity.'},
  {slug:'oct-vs-octa', title:'Compare OCT and OCTA', question:'Does a dark region on OCTA alone prove absent blood flow?', options:['Yes','No'], answer:1, explanation:'Reduced detectable signal may reflect slow flow, attenuation or artifacts. Correlate with structural OCT and image quality.'},
  {slug:'retinal-imaging-artifacts', title:'Recognize imaging artifacts', question:'Before interpreting a suspicious signal defect, what should you check?', options:['Image quality and corresponding structural scans','Only the color palette'], answer:0, explanation:'Image quality and structural correlation help distinguish possible artifacts from genuine findings.'},
  {slug:'multimodal-retinal-imaging', title:'Combine imaging modalities', question:'Why compare different imaging modalities?', options:['They always show identical information','They provide complementary information'], answer:1, explanation:'Different modalities reveal different structural or functional information. Correlation can clarify findings and limitations.'}
];

export default function ImagingPathway({slug, availableSlugs}) {
  const path = steps.filter(step => availableSlugs.includes(step.slug));
  const index = path.findIndex(step => step.slug === slug);
  const [choice,setChoice] = useState(null);
  const revealed = useRef(false);
  if(index < 0) return null;
  const step = path[index];
  return <section aria-label="Retinal imaging learning pathway" style={{borderBlock:'1px solid var(--line)',paddingBlock:24,marginBlock:32}}>
    <div className="eyebrow">Guided learning · {index+1} of {path.length}</div>
    <h2>Retinal imaging essentials</h2>
    <p>Build your understanding in sequence, or choose a topic to revisit.</p>
    <ol>{path.map((item,i)=><li key={item.slug} style={{marginBlock:8}}>{i===index?<strong aria-current="step">{item.title} (current)</strong>:<Link style={{textDecoration:'underline'}} href={'/article/'+item.slug} onClick={()=>track('Imaging pathway navigation',{destination:item.slug})}>{item.title}</Link>}</li>)}</ol>
    <h3>Check your understanding</h3>
    <p>{step.question}</p>
    {step.options.map((option,i)=><button key={option} type="button" aria-pressed={choice===i} onClick={()=>{setChoice(i);if(!revealed.current){revealed.current=true;track('Imaging knowledge check revealed',{lesson:slug});}}} style={{display:'block',width:'100%',textAlign:'left',padding:12,marginBlock:8,border:'1px solid #767676',background:choice===i?'#11181c':'#fff',color:choice===i?'#fff':'#11181c',font:'inherit',cursor:'pointer'}}>{option}</button>)}
    <div role="status" aria-live="polite">{choice!==null&&<p><strong>{choice===step.answer?'Correct.':'Consider this:'}</strong> {step.explanation}</p>}</div>
    <p>Educational knowledge check, not a clinical competency assessment. Review the article and its sources for context.</p>
    {path[index+1]&&<Link style={{textDecoration:'underline',fontWeight:600}} href={'/article/'+path[index+1].slug} onClick={()=>track('Imaging pathway next',{destination:path[index+1].slug})}>Next lesson: {path[index+1].title} →</Link>}
  </section>;
}
