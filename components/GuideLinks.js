import Link from 'next/link';

const oct = 'oct-explained';
const compare = 'oct-vs-octa';
const octa = 'octa-explained';
const devices = 'swept-source-vs-spectral-domain-oct';
const dye = 'fluorescein-angiography-vs-octa';
const artifacts = 'retinal-imaging-artifacts';
const wide = 'ultra-widefield-retinal-imaging';
const optics = 'adaptive-optics-retinal-imaging';

// Use section headings so inserting a paragraph elsewhere cannot move a study.
const links = {
  [oct]: {
    'OCT in one sentence': ['1957169'],
    'What the layers actually represent': [optics, 'How can you see individual photoreceptors?'],
    'Thickness maps are measurements, not universal constants': ['25707041'],
    'Spectral-domain, swept-source and the direction of travel': [devices, 'How do the two scanners differ?'],
    'What OCT cannot tell you by itself': [compare, 'What does OCTA add to a structural scan?'],
  },
  [compare]: {
    'What standard OCT is best at': [oct, 'How do you read an OCT cross-section?'],
    'What OCTA adds': [octa, 'How does OCTA detect motion?'],
    'Why OCTA can look more detailed than dye angiography': ['27409488'],
    'Why fluorescein angiography still answers something OCTA cannot': [dye, 'Which image shows dye leakage?'],
    'Artifacts change the comparison': [artifacts, 'Could a shadow explain the dark patch?'],
    'Quantification is tempting—and fragile': ['29982897'],
  },
  [octa]: {
    'The basic idea: look for change': ['22418228'],
    'Why depth resolution matters': [oct, 'Where are the retinal layers on a B-scan?'],
    'The slow-flow problem': [compare + '#octa-signal', 'Try the OCTA exercise. How would you report a dark patch?'],
    'Segmentation is both power and vulnerability': ['29982897'],
    'Why OCTA does not show leakage': [dye, 'When does fluorescein add information?'],
    'Quantifying vessels is harder than drawing them': [artifacts, 'Which artifacts can distort your measurements?'],
  },
  [devices]: {
    'They share more than the names suggest': [oct, 'How is an OCT volume built?'],
    'Deeper does not mean universally better': ['27881909'],
    'Retinal thickness can shift by device': ['25707041'],
    'Field of view changes the workflow': [wide, 'What can you see in the retinal periphery?'],
    'Resolution is not just an axial number': [optics, 'How does adaptive optics sharpen the image?'],
  },
  [dye]: {
    'What OCTA gives you': [octa, 'How is an en face flow map built?'],
    'Cases where the difference becomes obvious': ['31238419'],
    'Artifacts versus dye behavior': [artifacts, 'What could hide a flow signal?'],
    'Why multimodal imaging persists': ['31012539'],
    'A useful language discipline': [compare + '#octa-signal', 'Practise describing a finding on rounds'],
  },
  [artifacts]: {
    'Motion: the eye never truly holds still': ['29982897'],
    'Segmentation: when software draws the wrong boundary': [oct, 'Which layers should the boundaries follow?'],
    'Projection: vessels appearing where they are not': [octa, 'How does OCTA separate vascular layers?'],
    'Shadowing and low signal: absence can be artificial': [compare + '#octa-signal', 'Test yourself on a dark patch'],
    'Widefield distortion: flattening a sphere': [wide, 'What changes at the edge of the image?'],
    'Quantitative outputs inherit the artifact': ['38447922'],
  },
  [wide]: {
    'The diabetic-retinopathy test case': ['41792656'],
    'Peripheral lesions and prognosis': ['35980608'],
    'A newer signal: quantified peripheral hemorrhage': ['42120190'],
    'Widefield is becoming multimodal': [dye, 'How does dye angiography differ from OCTA?'],
    'Field of view should be reported carefully': [artifacts, 'How can distortion change peripheral measurements?'],
  },
  [optics]: {
    'How adaptive optics entered retinal imaging': ['19436374'],
    'What cellular resolution changes': ['24260224'],
    'A current test: can AO become a progression biomarker?': ['42252293'],
    'Why this is still mostly a research technology': [oct, 'What can conventional OCT measure?'],
    'Cell counting is not trivial': [artifacts, 'How can image quality bias a measurement?'],
  },
};

export default function GuideLinks({ article, heading }) {
  const entry = links[article.slug]?.[heading];
  if (!entry) return null;
  const [target, question] = entry;
  const style = { textDecoration: 'underline', textUnderlineOffset: '0.2em', overflowWrap: 'anywhere' };
  if (question) return <p><Link style={style} href={'/article/' + target}>{question}</Link></p>;
  const paper = article.references?.find(r => r.url === 'https://pubmed.ncbi.nlm.nih.gov/' + target + '/');
  return paper ? <p>Read on PubMed · <a href={paper.url} style={style}>{paper.title}</a></p> : null;
}
