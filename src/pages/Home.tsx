import { motion } from "framer-motion";
import { ArrowRight, Sparkles, WandSparkles, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { characters } from "../data/characters";
import { useAuth } from "../auth/useAuth";

export default function Home() {
  const featured = characters.slice(0, 8);
  const { user, openAuth } = useAuth();
  return <main className="home-world">
    <section className="home-intro">
      <span className="home-kicker"><Sparkles size={15}/> WELCOME TO YOUR LITTLE STYLE KINGDOM</span>
      <h1>Pick a character.<br/><span>Let the magic begin.</span></h1>
      <p>Meet your new besties, dream up beautiful outfits and make every look your own.</p>
      <div className="home-quick-links">
        {user ? <><Link className="home-main-cta" to="/characters"><WandSparkles size={18}/> Explore all characters <ArrowRight size={17}/></Link><Link className="home-mystery-link" to="/mystery-box">A surprise is waiting <span>🎁</span></Link></> : <button className="home-main-cta" onClick={() => openAuth("register")}><WandSparkles size={18}/> Create an account to enter <ArrowRight size={17}/></button>}
      </div>
    </section>
    {user && <section className="home-character-section" aria-label="Featured characters">
      <div className="home-section-title"><div><span>YOUR NEW FRIENDS</span><h2>Who will you style today?</h2></div><Link to="/characters">See all characters <ArrowRight size={16}/></Link></div>
      <div className="home-character-grid">{featured.map((character, index) => <motion.div key={character.id} className={`home-character-card ${character.colors}`} whileHover={{y:-7, rotate:index%2===0?-1:1}} transition={{type:"spring",stiffness:260}}>
        <div className="home-character-avatar">{character.emoji}<span>✦</span></div><strong>{character.name}</strong><small>{character.category}</small>
        <Link to={`/characters?character=${character.id}`}>Meet {character.name} <ArrowRight size={14}/></Link>
      </motion.div>)}</div>
      <p className="home-love-note"><Heart size={15} fill="currentColor"/> A happy little world made for big imaginations.</p>
    </section>}
    {!user && <section className="home-character-section home-guest-note"><div className="home-section-title"><div><span>YOUR STYLE ADVENTURE STARTS HERE</span><h2>A whole world is waiting behind the sign-in ✨</h2></div></div><p>Create a free account or sign in to unlock characters, the fashion closet, photoshoots and your saved looks.</p><button className="home-main-cta" onClick={() => openAuth("register")}>Join Glamora <Sparkles size={17}/></button></section>}
  </main>;
}
