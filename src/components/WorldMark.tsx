const palettes:Record<string,string[]>={
 "star-wars":["#ffdc76","#384f82","#080e21"],
 "harry-potter":["#ffe3aa","#654884","#140f24"],
 "lord-of-the-rings":["#f6dc9c","#486b51","#0b1b18"],
 "black-clover":["#ffb1a0","#7f263b","#180f19"],
 "delicious-in-dungeon":["#ffd696","#96502a","#221715"],
 warcraft:["#ffda88","#315c8e","#0d1628"],
 frieren:["#ccfff3","#417c80","#102231"]
};
export function sky(world:string){
 const [,light,dark]=palettes[world];
 const art:Record<string,string>={
 "star-wars":"/images/universes/star-wars.webp",
 "harry-potter":"/images/universes/harry-potter.webp",
 "lord-of-the-rings":"/images/universes/lord-of-the-rings.webp",
 "black-clover":"/images/universes/black-clover.webp",
 "delicious-in-dungeon":"/images/universes/delicious-in-dungeon.webp",
 frieren:"/images/universes/frieren.svg",
 warcraft:"/images/wow1.jpeg"
 };
 return "linear-gradient(90deg,"+dark+"f5 0%,"+dark+"22 15%,"+dark+"44 38%,"+dark+"b8 61%,"+dark+"d9 85%,"+dark+" 100%), radial-gradient(ellipse at 22% 50%,"+light+"22,transparent 65%), url("+art[world]+") center 44% / cover no-repeat";
}
export default function WorldMark({world}:{world:string}){
 const [ink]=palettes[world],star=world==="star-wars";
 return <div aria-hidden style={{display:"grid",placeItems:"center",width:"min(100%,280px)",background:"none"}}>
 <svg viewBox="0 0 480 166" style={{width:"100%",height:"auto",maxHeight:94,filter:"drop-shadow(0 3px 8px #0009)"}} fill="none" stroke={ink} strokeLinejoin="round">
 {Array.from({length:78},(_,j)=><circle key={j} cx={9+j*137%462} cy={6+j*j*17%153} r={j%6===0?1.3:.55} stroke="none" fill={ink} opacity={.23+j%5*.14}/>)}
 {star?<g>
 <g opacity=".55"><circle cx="355" cy="65" r="54"/><circle cx="373" cy="43" r="13"/><path d="M302 64l107 6M304 68l104 6M5 150Q240 81 475 150M5 154Q240 85 475 154"/></g>
 <g strokeWidth="3.4" fill="#101933" transform="translate(57 21) scale(1.16 1)">
 <path d="M0 54H96Q119 54 108 36L91 16H112V2H78Q58 2 69 20L85 40H0ZM117 2H171V16H153V54H135V16H117ZM166 54L185 2H209L228 54H209L206 45H187L184 54ZM191 32H202L197 16ZM232 54V2H267Q296 2 279 31L273 35L287 40H315V54H279Q267 54 251 32V54ZM251 16V25H263Q272 20 263 16Z" fillRule="evenodd"/>
 <path d="M25 63H44L50 92L59 63H75L84 92L90 63H109L95 115H75L67 89L59 115H39ZM105 115L124 63H148L167 115H148L145 106H126L123 115ZM130 93H141L136 77ZM171 115V63H206Q235 63 218 92L212 96L226 101H253L237 81Q225 63 246 63H285V77H259L275 97Q287 115 264 115H218Q206 115 190 93V115ZM190 77V86H202Q211 81 202 77Z" fillRule="evenodd"/>
 </g></g>:<>
 <g transform="translate(240 46)" strokeWidth="2">
 <circle r="38" opacity=".42"/><circle r="33" opacity=".25"/>
 {world==="black-clover"?Array.from({length:5},(_,j)=><path key={j} transform={"rotate("+j*72+")"} fill={ink} d="M0 -5C-5 -10 -23 -24 -11 -30Q-5 -33 0 -26Q5 -33 11 -30C23 -24 5 -10 0 -5"/>):
 <path d={({
 "harry-potter":"M0 -32L-30 22H30ZM0 -32V22M0 -12a17 17 0 1 0 .01 0",
 "lord-of-the-rings":"M-30 6Q0 -22 30 6Q0 34 -30 6ZM-30 6V-3Q0 -32 30 -3V6M-23 0Q0 19 23 0",
 warcraft:"M-27 -19L0 -28L27 -19L22 9L0 31L-22 9ZM-20 -11L-10 13L0 -8L10 13L20 -11L10 2L0 -21L-10 2Z",
 frieren:"M0 -32Q4 -5 29 0Q4 5 0 32Q-4 5 -29 0Q-4 -5 0 -32ZM-25 22Q-8 24 0 32Q8 24 25 22M-21 -20L21 20M21 -20L-21 20",
 "delicious-in-dungeon":"M-26 2H26Q21 27 0 27Q-21 27 -26 2ZM-11 -3C-22 -15 -3 -13 -12 -25M0 -3C-11 -15 8 -13 0 -29M11 -3C0 -15 19 -13 11 -25M18 2L33 -19"
 } as Record<string,string>)[world]}/>}
 </g>
 <path opacity=".6" d="M26 75Q121 74 194 45M454 75Q359 74 286 45M53 142H223L240 150L257 142H427M240 141l5 5 -5 5 -5 -5Z"/>
 <text x="240" y="123" textAnchor="middle" stroke="none" fill={ink} fontFamily="Georgia,serif" fontWeight={world==="warcraft"?800:500} fontSize={world.length>13?29:39} letterSpacing={world.length>13?1:3}>{world==="lord-of-the-rings"?"THE LORD OF THE RINGS":world.replaceAll("-"," ").toUpperCase()}</text>
 </>}
 </svg></div>
}
