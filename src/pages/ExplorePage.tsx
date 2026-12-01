import { ArrowRight, Camera, Crown, Palette, Scissors, Shirt, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
const studios = [
 {icon:Palette,title:"Character Studio",desc:"Choose a character and create a look that feels like you.",tag:"CREATE",tone:"pink"},
 {icon:Sparkles,title:"Makeup Studio",desc:"Play with cheerful colours, blush, eyeshadow and more.",tag:"GLOW",tone:"lavender"},
 {icon:Scissors,title:"Hair Salon",desc:"Try braids, curls, ponytails and pretty hair colours.",tag:"STYLE",tone:"peach"},
 {icon:Shirt,title:"Fashion Closet",desc:"Mix dresses, tops, skirts, trousers, shoes and accessories.",tag:"DRESS UP",tone:"blue"},
 {icon:Crown,title:"Fashion Designer",desc:"Build a signature outfit with your favourite combinations.",tag:"DESIGN",tone:"yellow"},
 {icon:Camera,title:"Photoshoot Studio",desc:"Pick a dreamy scene, pose and capture your creation.",tag:"CAPTURE",tone:"green"},
];
export default function ExplorePage(){return <main className="subpage"><header className="subpage-heading"><span>✧ THE GLAMORA PLAYGROUND</span><h1>Choose your <em>creative adventure</em></h1><p>Every studio is a new little world to explore.</p></header><div className="studio-grid">{studios.map(s=>{const Icon=s.icon;return <article className={`studio-card ${s.tone}`} key={s.title}><span className="studio-tag">{s.tag}</span><div className="studio-icon"><Icon size={27}/></div><h2>{s.title}</h2><p>{s.desc}</p><Link to={`/characters?studio=${encodeURIComponent(s.title)}`}>Open studio <ArrowRight size={16}/></Link></article>})}</div><div className="subpage-banner"><span>🎀</span><div><strong>Your imagination is the only limit.</strong><p>Start with a character and let your style story unfold.</p></div><Link to="/characters">Meet the characters <ArrowRight size={16}/></Link></div></main>}
