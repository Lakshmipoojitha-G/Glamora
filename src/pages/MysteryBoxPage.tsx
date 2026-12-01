import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, Sparkles, RotateCcw, WandSparkles } from "lucide-react";
import { Link } from "react-router-dom";
const prizes=[
 {name:"Rainbow Star Sneakers",emoji:"🌈",extra:"👟",note:"A pair of super-comfy shoes in every colour of the rainbow!",rarity:"SUPER SPARKLY"},
 {name:"Moonlight Princess Crown",emoji:"👑",extra:"🌙",note:"A twinkly crown fit for the kindest queen in the kingdom.",rarity:"RARE TREASURE"},
 {name:"Butterfly Fairy Wings",emoji:"🦋",extra:"✨",note:"Flutter into your next adventure with magical wings.",rarity:"MAGIC FIND"},
 {name:"Cupcake Party Outfit",emoji:"🧁",extra:"🎀",note:"The sweetest party look, topped with a little bow.",rarity:"SWEET SURPRISE"},
 {name:"Golden Glitter Boots",emoji:"🥾",extra:"⭐",note:"Make every step shine with these golden boots.",rarity:"GOLDEN GIFT"},
 {name:"Petal Power Accessory Set",emoji:"🌸",extra:"💎",note:"Flowers, gems and a sprinkle of garden magic.",rarity:"SPECIAL DROP"},
 {name:"Unicorn Dream Dress",emoji:"🦄",extra:"👗",note:"A dreamy dress inspired by the most magical unicorn.",rarity:"ULTRA MAGICAL"},
 {name:"Starry Night Hair Kit",emoji:"🌟",extra:"💇‍♀️",note:"A new hairstyle with celestial sparkle.",rarity:"NIGHT SKY FIND"},
];
export default function MysteryBoxPage(){const [opened,setOpened]=useState(false);const [prize,setPrize]=useState<typeof prizes[number]|null>(null);const [count,setCount]=useState(0);const open=()=>{let next=prizes[Math.floor(Math.random()*prizes.length)];if(prizes.length>1&&next===prize)next=prizes[(prizes.indexOf(next)+1)%prizes.length];setPrize(next);setOpened(true);setCount(c=>c+1);
try {
    const stored = JSON.parse(localStorage.getItem("glamora-unlocked-mystery-prizes") || "[]");
    if (!stored.some((p: any) => p.name === next.name)) {
        stored.push(next);
        localStorage.setItem("glamora-unlocked-mystery-prizes", JSON.stringify(stored));
    }
    localStorage.setItem("glamora-active-mystery-item", JSON.stringify(next));
} catch(e) {}
};return <main className="mystery-page"><header className="subpage-heading"><span>✧ A LITTLE MAGIC IS WAITING</span><h1>What's inside the <em>mystery box?</em></h1><p>Give the box a tap. You never know what fabulous surprise is hiding inside!</p></header><div className="mystery-play-area"><div className="mystery-stars" aria-hidden="true">✦　✧　✦　✧　✦</div><AnimatePresence mode="wait">{!opened?<motion.button key="closed" className="big-gift-button" onClick={open} whileHover={{scale:1.05,rotate:-2}} whileTap={{scale:.92}} initial={{scale:.8,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:.6,opacity:0,rotate:12}} aria-label="Open the mystery gift box"><span className="gift-glow">✨</span><span className="gift-box">🎁</span><strong>Tap to open!</strong><small>Your surprise is waiting</small></motion.button>:<motion.div key="opened" className="prize-reveal" initial={{scale:.4,opacity:0,rotate:-8}} animate={{scale:1,opacity:1,rotate:0}} transition={{type:"spring",stiffness:170,damping:13}}><span className="prize-rarity">{prize?.rarity}</span><div className="prize-emojis">{prize?.emoji}<span>{prize?.extra}</span></div><h2>{prize?.name}</h2><p>{prize?.note}</p><div className="prize-confetti">✦ ✧ ✨ ✧ ✦</div><div style={{ display: "flex", flexDirection: "column", gap: "10px", alignItems: "center", marginTop: "12px" }}>
    <Link
        to={prize ? `/characters?studio=Fashion%20Closet&mysteryItem=${encodeURIComponent(prize.name)}` : "/characters?studio=Fashion%20Closet"}
        onClick={() => {
            if (!prize) return;
            try {
                const stored = JSON.parse(localStorage.getItem("glamora-unlocked-mystery-prizes") || "[]");
                if (!stored.some((p: any) => p.name === prize.name)) {
                    stored.push(prize);
                    localStorage.setItem("glamora-unlocked-mystery-prizes", JSON.stringify(stored));
                }
                localStorage.setItem("glamora-active-mystery-item", JSON.stringify(prize));
            } catch (e) {}
        }}
        className="open-again"
        style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "linear-gradient(135deg, #e066a3, #9966cc)",
            color: "#ffffff",
            fontWeight: "bold",
            textDecoration: "none",
            padding: "12px 24px",
            borderRadius: "999px",
            boxShadow: "0 4px 15px rgba(224, 102, 163, 0.4)",
            cursor: "pointer"
        }}
    >
        <Sparkles size={18} /> ✨ Wear This Prize on My Character!
    </Link>
    <button className="open-again" onClick={()=>setOpened(false)}>
        <RotateCcw size={16}/> Shake for another surprise
    </button>
</div></motion.div>}</AnimatePresence><div className="mystery-footnote"><Sparkles size={15}/> Surprise opened: {count}</div></div><div className="mystery-bottom"><div><Gift size={22}/><strong>Every box holds a new idea!</strong><p>Discover shoes, dresses, hair accessories and magical treasures.</p></div><Link to="/characters?studio=Fashion%20Closet"><WandSparkles size={17}/> Try your surprise on a character</Link></div></main>}
