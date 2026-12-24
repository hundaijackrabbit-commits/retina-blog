export default function LearningDiagrams({kind='oct'}) {
 const oct=kind==='oct';
 return <figure style={{margin:'24px 0',maxWidth:720}}>
 <svg viewBox="0 0 640 300" width="100%" role="img" aria-label={oct?'Original schematic showing A-scans combined into a B-scan across simplified retinal layers':'Original schematic comparing structural OCT with an en face OCTA flow map'}>
 <rect width="640" height="300" rx="12" fill="#101c28"/>
 {oct?<g>
 <text x="24" y="32" fill="#fff" fontSize="18">A-scans → B-scan</text>
 {[0,1,2,3,4,5,6].map(i=><g key={i}><path d={'M'+(70+i*48)+' 52 v65'} stroke="#8bd8ef" strokeDasharray="5 4"/><path d={'M'+(65+i*48)+' 110 l5 8 5 -8'} fill="none" stroke="#8bd8ef"/></g>)}
 {[0,1,2,3].map(i=><path key={i} d={'M24 '+(128+i*25)+' Q180 '+(115+i*25)+' 240 '+(145+i*25)+' T416 '+(128+i*25)+' L416 '+(146+i*25)+' Q300 '+(163+i*25)+' 240 '+(163+i*25)+' T24 '+(146+i*25)+' Z'} fill={['#f5c99b','#c37c83','#e5ad77','#8f9ec4'][i]}/>)}
 <text x="430" y="145" fill="#fff" fontSize="15">Inner retina</text><text x="430" y="222" fill="#fff" fontSize="15">Outer retina</text><text x="24" y="275" fill="#c6d9e7" fontSize="15">Adjacent depth profiles form a cross-section.</text>
 </g>:<g><text x="24" y="32" fill="#fff" fontSize="18">Structural OCT</text><text x="336" y="32" fill="#fff" fontSize="18">OCTA flow signal</text>
 {[0,1,2,3].map(i=><path key={i} d={'M24 '+(95+i*25)+' Q160 '+(135+i*25)+' 296 '+(95+i*25)} fill="none" stroke={['#f5c99b','#c37c83','#e5ad77','#8f9ec4'][i]} strokeWidth="13"/>)}
 <rect x="336" y="60" width="280" height="160" fill="#203647" rx="6"/>
 {['M336 140 Q430 80 616 150','M380 120 L400 60','M420 110 Q470 170 480 220','M520 120 L560 60','M550 135 L590 220','M460 110 L470 60'].map(d=><path key={d} d={d} stroke="#8bd8ef" strokeWidth="4" fill="none"/>)}
 <text x="24" y="260" fill="#c6d9e7" fontSize="15">Depth-resolved structure</text><text x="336" y="260" fill="#c6d9e7" fontSize="15">Motion-derived vascular map</text></g>}
 </svg><figcaption>Original Retina.blog teaching schematic. Simplified, not to scale; not a patient scan. {oct?<a href="https://pubmed.ncbi.nlm.nih.gov/1957169/">Foundational OCT research</a>:<a href="https://pubmed.ncbi.nlm.nih.gov/39894444/">OCTA terminology consensus</a>}.</figcaption></figure>;
}
