import Link from 'next/link';
import LearningDiagrams from '../../components/LearningDiagrams';
import {articles} from '../../lib/content';
export const metadata={title:'Retina Learning Centre',description:'Explore retinal imaging lessons, original diagrams, knowledge checks and research references.'};
const sequence=['oct-explained','oct-vs-octa','retinal-imaging-artifacts','multimodal-retinal-imaging'];
export default function Learn(){
 const lessons=sequence.map(slug=>articles.find(a=>a.slug===slug)).filter(Boolean);
 const guides=articles.filter(a=>a.category==='Imaging'&&!sequence.includes(a.slug));
 return <main className="article-page"><div className="article-hero"><div className="eyebrow">RETINA LEARNING CENTRE</div><h1>Learn to see the retina.</h1><p className="dek">Build imaging knowledge, practise interpretation and follow the evidence.</p></div>
 <div style={{maxWidth:900,margin:'0 auto',padding:'24px 20px'}}>
 <h2>Start with imaging essentials</h2><LearningDiagrams/>
 <ol>{lessons.map(a=><li key={a.slug} style={{marginBlock:20}}><h3><Link href={'/article/'+a.slug}>{a.title} →</Link></h3><p>{a.dek}</p></li>)}</ol>
 <h2>Compare imaging methods</h2><LearningDiagrams kind="compare"/>
 <h2>Practice case</h2><p>A dark patch appears on a schematic OCTA map. What can you conclude from the signal alone?</p><p><Link href="/article/oct-vs-octa#octa-signal">Try the interactive interpretation exercise →</Link></p>
 <h2>Explore more imaging guides</h2><ul>{guides.map(a=><li key={a.slug} style={{marginBlock:12}}><Link href={'/article/'+a.slug}>{a.title} →</Link></li>)}</ul>
 <h2>Research reading list</h2><p>Explore the original references attached to each lesson.</p><ul>{lessons.filter(a=>a.references?.length).map(a=><li key={a.slug} style={{marginBlock:12}}><Link href={'/article/'+a.slug+'#references'}>{a.title} — sources</Link></li>)}</ul>
 <p>For education only; not a substitute for clinical training or individual medical assessment.</p></div></main>;
}
