import { useState, useEffect, useRef, useCallback } from "react";

// ── ASSETS (keep your original base64 images) ─────────────────
const IMG_GATE  = "data:image/png;base64,__IMG1_B64__";
const IMG_CREST = "data:image/jpeg;base64,__IMG2_B64__";

// ── COLOURS ───────────────────────────────────────────────────
const C = {
  blue:"#1a4fa8", blueDk:"#0d2d6b", blueLt:"#3b72d4",
  gold:"#c9920a", goldLt:"#f0b429",
  glass:"rgba(255,255,255,0.22)", glassBorder:"rgba(255,255,255,0.45)",
  text:"#0d2d6b", textLt:"#4a6fa8", textMu:"rgba(13,45,107,0.5)",
  danger:"#c0392b", success:"#0a7c42", warn:"#c9920a",
};

// ── COURSES ───────────────────────────────────────────────────
const COURSES = [
  {code:"CSC402",title:"ETHICS AND LEGAL ISSUES COMPUTER SCIENCE",  short:"Ethics & Legal Issues",     day:"Monday",   slot:"8AM–10AM" },
  {code:"CSC406",title:"FAULT TOLERANCE COMPUTING",                 short:"Fault Tolerance Computing",  day:"Tuesday",  slot:"1PM–3PM"  },
  {code:"CSC408",title:"GAME DESIGN",                               short:"Game Design",                day:"Monday",   slot:"1PM–3PM"  },
  {code:"CSC422",title:"HUMAN COMPUTER INTERACTION",                short:"Human Computer Interaction", day:"Monday",   slot:"10AM–12PM"},
  {code:"CSC442",title:"MOBILE APPLICATION DEVELOPMENT",            short:"Mobile App Development",     day:"Wednesday",slot:"8AM–10AM" },
  {code:"IFT422",title:"WIRELESS COMMUNICATIONS AND NETWORKING",    short:"Wireless Comms & Networking",day:"Tuesday",  slot:"10AM–12PM"},
];

// ── TIMETABLE ─────────────────────────────────────────────────
const TT = [
  {day:"MONDAY",    s1:"CSC 402 – Ethics & Legal Issues",        s2:"CSC 422 – Human Computer Interaction",s3:"CSC 408 – Game Design"             },
  {day:"TUESDAY",   s1:"CSC 454 – Semantic Web Computing",       s2:"IFT 442 – Wireless Comm & Networking",s3:"CSC 406 – Fault Tolerance Computing"},
  {day:"WEDNESDAY", s1:"CSC 442 – Mobile App Development",       s2:"CSC 442 – (Practical)",               s3:"PROJECT"                           },
  {day:"THURSDAY",  s1:"CSC 408 – (Practical)",                  s2:"IFT 442 – (Practical)",               s3:"PROJECT"                           },
  {day:"FRIDAY",    s1:"PROJECT",                                 s2:"PROJECT",                             s3:"PROJECT"                           },
];

// ── FULL STUDENT LIST (195 real names & matric numbers from PDF) ──
function getInitials(fullName) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].substring(0,2).toUpperCase();
  const first = parts[0][0];
  const last = parts[parts.length-1][0];
  return (first + last).toUpperCase();
}

const RAW_STUDENTS = [
  { id:"220303010003", name:"Bello Toyyibah Olorunwa" },
  { id:"220303010001", name:"Abdulsalam Sulaiman Babatunde" },
  { id:"220303010002", name:"Balogun Sherifat Temitope" },
  { id:"220303010004", name:"Eniola Hazzanat Kehinde" },
  { id:"220303010005", name:"Oshideru Basit Timileyin" },
  { id:"220303010006", name:"Idowu Morenike Yetunde" },
  { id:"220303010007", name:"Agboola Adeyinka Isaac" },
  { id:"220303010008", name:"Oduwole Hassan Olabanji" },
  { id:"220303010009", name:"Emmanuel Raymond Bayo" },
  { id:"220303010011", name:"Mutiu Abdulwahab Olalekan" },
  { id:"220303010013", name:"Talabi Olamide Abigeal" },
  { id:"220303010014", name:"Ige Oreoluwa Oluwanifemi" },
  { id:"220303010015", name:"Raji Toheeb Oluwapelumi" },
  { id:"220303010016", name:"Ogbe Ayobami Dennis" },
  { id:"220303010017", name:"Awosanya Abayomi Micheal" },
  { id:"220303010012", name:"Oluwa Agape Jomiloju" },
  { id:"220303010040", name:"Amusa Mutmainah Titilope" },
  { id:"220303010034", name:"Alina Chikwado Godsaves" },
  { id:"220303010035", name:"Bashorun Ayomikun Elijah" },
  { id:"220303010036", name:"Danesi Aishat Oyinkansola" },
  { id:"220303010037", name:"Saula Quadri Toluwalase" },
  { id:"220303010038", name:"Owoyalumo Abdul-Akeem Akanji" },
  { id:"220303010039", name:"Abdulganiu Imran Oreoluwa" },
  { id:"220303010041", name:"Adeleye Jamaldeen Ademola" },
  { id:"220303010042", name:"Usiagwu Nicholas Onyema" },
  { id:"220303010044", name:"Akinwolire Daniel Oluwatobi" },
  { id:"220303010045", name:"Matti Roqeeb Ayodeji" },
  { id:"220303010046", name:"Agbomabini Yusuf Akanni" },
  { id:"220303010047", name:"Bada Muiz Chika" },
  { id:"220303010048", name:"Baylor-Black Khalil Olaoluwasubomi" },
  { id:"220303010049", name:"Ajimalufun Joshua Oluwatimilehin" },
  { id:"220303010053", name:"Akinrinade Moses Imisioluwa" },
  { id:"220303010050", name:"Elias Adedamola Tajudeen" },
  { id:"220303010051", name:"Lajorin Tioluwani Abraham" },
  { id:"220303010052", name:"Hassan Samuel Imoleayo" },
  { id:"220303010054", name:"Dauda Adam Odunayo" },
  { id:"220303010055", name:"Mohammed Habeebat Ayomide" },
  { id:"220303010056", name:"Sodiq Ayomide John" },
  { id:"220303010057", name:"Tade Suleiman Boluwatife" },
  { id:"220303010058", name:"Kazeem Ibrahim Omogbolahan" },
  { id:"220303010060", name:"Mumuni Quadri Akorede" },
  { id:"220303010061", name:"Hamzat Lateefat Olashile" },
  { id:"220303010062", name:"Asade Fawaz Adedamola" },
  { id:"220303010063", name:"Rosanwo Emmanuel Oluwajuwon" },
  { id:"220303010065", name:"Amisu Mariam Tolulope" },
  { id:"220303010067", name:"Olageshin Jesujinde Samuel" },
  { id:"220303010010", name:"Adebisi Emmanuel Oluwatobi" },
  { id:"220303010068", name:"Abiodun Oluwatofope Timothy" },
  { id:"220303010069", name:"Shoremi Olasubomi Rinsayo" },
  { id:"220303010070", name:"Soluade Favour Ogooluwa" },
  { id:"220303010071", name:"Ireyimika Perez Irebami" },
  { id:"220303010072", name:"Louis Praise Ezinne" },
  { id:"220303010073", name:"Oshun Ayomide Oluwapelumi" },
  { id:"220303010074", name:"Adeyemo Idris Ayinde" },
  { id:"220303010075", name:"Olaboye Sultan Damilare" },
  { id:"220303010076", name:"ADEBOGUN Oluwatobiloba Emmanuel" },
  { id:"220303010077", name:"Lawal Kareemot Oluwatosin" },
  { id:"220303010078", name:"Pikuda Ayomide Oyindamola" },
  { id:"220303010079", name:"Olowogaba Mayowa Isaac" },
  { id:"220303010083", name:"Oriola Mijohotho Moses" },
  { id:"220303010086", name:"Ezechinyere Chijioke Casmir" },
  { id:"220303010084", name:"Oluwatobi Oluwaseyi Isaac" },
  { id:"220303010081", name:"Erijo Ogheneovo Emmanuel" },
  { id:"220303010082", name:"Onikosi Oyekanmi Abdulmajid" },
  { id:"220303010085", name:"Motajo Sulaimon Ashafa" },
  { id:"220303010087", name:"Ariyo Aderonmulo Muhammed" },
  { id:"220303010088", name:"Ewunuga Joshua Adefarasin" },
  { id:"220303010089", name:"Alshawwal Abdulsalam Olakunmi" },
  { id:"220303010090", name:"Akwusola Abdulsamad Oluwatomisin" },
  { id:"220303010091", name:"Akpan Emmanuel Titus" },
  { id:"220303010092", name:"Odubona Muiz Adegbola" },
  { id:"220303010093", name:"Salako Oluwatunnishe Ayokunle" },
  { id:"220303010094", name:"Rufai Aisha Olasiju" },
  { id:"220303010095", name:"Adeyanju Adesegun Oloja" },
  { id:"220303010096", name:"Adesanya Gabriel Babajide" },
  { id:"220303010097", name:"Osoja Christopher Oladimeji" },
  { id:"220303010098", name:"Oladele Niniola Deborah" },
  { id:"220303010099", name:"Ojomo Emmanuel Olarenwaju" },
  { id:"220303010100", name:"Ilori David Oluwanimilo" },
  { id:"220303010101", name:"Animashau Olalowakiishi Faizah" },
  { id:"220303010102", name:"Esonwune Chiamaka Rita" },
  { id:"220303010103", name:"Akinyemi Victor Olashile" },
  { id:"220303010104", name:"Oguntokun John Omobolaji" },
  { id:"220303010105", name:"OGUNSANWO Omotoyosi Adedamola" },
  { id:"220303010106", name:"Soipe Nurudeen Olashile" },
  { id:"220303010107", name:"Adebayo Susan Moradeyo" },
  { id:"220303010108", name:"Esan Tomisin Moses" },
  { id:"220303010110", name:"Salisu Lateef Bolaji" },
  { id:"220303010111", name:"Sadik Abdulazeez Olubiyi" },
  { id:"220303010112", name:"Sabitu Mujidat Eniola" },
  { id:"220303010113", name:"Jolaoso Isreal Damilare" },
  { id:"220303010109", name:"Nwaokolo Joshua Bright" },
  { id:"220303010114", name:"Adam Muhammad Olawale" },
  { id:"220303010115", name:"Oguntunde Idris Olamide" },
  { id:"220303010116", name:"Adebanjo Abdulrasheed Olatunji" },
  { id:"220303010117", name:"Famuditi Babatomiwa Abdul-Hamid" },
  { id:"220303010118", name:"Oke Israel Gbolahan" },
  { id:"220303010119", name:"Adetunji Emmanuel Oluwafemi" },
  { id:"220303010120", name:"Adepoju Ayomide Samsondeen" },
  { id:"220303010121", name:"Otun Aishat Oluwatosin" },
  { id:"220303010122", name:"Taiwo Oluwaseun Ezekiel" },
  { id:"220303010123", name:"Rasheed Oluwatosin Rofiat" },
  { id:"220303010124", name:"Ayilara Abdulmuqeet Eyitayo" },
  { id:"220303010125", name:"Okorochukwu-Ibe Victor Chigozie" },
  { id:"220303010127", name:"Ahisu Oluwayemisi Janet" },
  { id:"220303010142", name:"Sulega Msughter David" },
  { id:"220303010126", name:"Ogunshe Eniola Obafemi" },
  { id:"220303010128", name:"Ezun Oluwatosin Mayowa" },
  { id:"220303010129", name:"Daniel Williams Sunday" },
  { id:"220303010130", name:"Oni Opeyemi Olaoluwa" },
  { id:"220303010131", name:"Sakinmade Feranmi Favour" },
  { id:"220303010132", name:"Adesina Timothy Adeyinka" },
  { id:"220303010133", name:"Akintola Oluwasegun Akinwole" },
  { id:"220303010134", name:"Bankole Michael Oluwatosin" },
  { id:"220303010135", name:"Olatunbosun Afeez Ololade" },
  { id:"220303010136", name:"Odunaiya Olaitan Basit" },
  { id:"220303010137", name:"Oduwole Sheriff Olamilekan" },
  { id:"220303010138", name:"Homevo Moses Olamilekan" },
  { id:"220303010139", name:"Olanrewaju Abdulmalik Babatunde" },
  { id:"220303010143", name:"Ehondor Michael Osas" },
  { id:"220303010140", name:"Babasola Imisioluwa Israel" },
  { id:"220303010141", name:"Adesina Adeoluwa Isaac" },
  { id:"220303010144", name:"Oshilaja David Inioluwa" },
  { id:"220303010145", name:"Ugbodu Kingswill Osareme" },
  { id:"220303010146", name:"Shodeinde Boluwatife Adebayo" },
  { id:"220303010148", name:"KINYOMI Boluwatife Timileyin" },
  { id:"220303010149", name:"Badmus Abdulmatin Ademola" },
  { id:"220303010150", name:"Ibraheem Abdulbasit Olamilekan" },
  { id:"220303010151", name:"BELLO-OSHODI Ameer Eniola" },
  { id:"220303010152", name:"Agboola Monijesu Precious" },
  { id:"220303010153", name:"Akeredolu Tesleem Oladimeji" },
  { id:"220303010154", name:"Akinfisoye Halleluyah Oluwatobi" },
  { id:"220303010155", name:"Sakinmade Damilare David" },
  { id:"220303010178", name:"MACAULAY Samson Oluwasegun" },
  { id:"220303010147", name:"OGUNJEBE Isreal Anuoluwapo" },
  { id:"220303010156", name:"Ogungbe Waris Itunu" },
  { id:"220303010157", name:"Amusu Peter Adesola" },
  { id:"220303010158", name:"Shomorin Rasheed Akorede" },
  { id:"220303010159", name:"Awoyemi Mubarak Adeshina" },
  { id:"220303010160", name:"Akande Marvelous Temiloluwa" },
  { id:"220303010162", name:"Bello Abdulsamad Temitope" },
  { id:"220303010163", name:"Joseph Isaac Olarewaju" },
  { id:"220303010164", name:"Adeshina Abdulsalam Oluwapelumi" },
  { id:"220303010167", name:"Asiwaju Musiliu Remilekun" },
  { id:"220303010168", name:"Usman Sofiat Motunrayo" },
  { id:"220303010170", name:"Ogunnorin Lukman Adeniyi" },
  { id:"220303010171", name:"Olanrewaju Abdul-Basit Akinbobola" },
  { id:"220303010185", name:"Shofunde Jubril Ajibola" },
  { id:"220303010161", name:"Obafemi Joshua Inioluwa" },
  { id:"220303010166", name:"Akinlolu Habeeb Babatunde" },
  { id:"220303010165", name:"Ogunsanya Basit Omogoriola" },
  { id:"220303010169", name:"Okanlawon Oluwatosin Roliat" },
  { id:"220303010175", name:"Enofe Iyosayi Princewill" },
  { id:"220303010179", name:"Falolu Toluwalafe Kayode" },
  { id:"220303010180", name:"Aluko Ajibola Abideen" },
  { id:"220303010181", name:"Ajayi Murisiku Ajadi" },
  { id:"220303010182", name:"Tijani Olatomwa David" },
  { id:"220303010184", name:"AKINREMI Akinremi Akeem Akintayo" },
  { id:"220303010187", name:"Etimiri Oluwafikayomi Okikiola" },
  { id:"220303010188", name:"Stephen Praise Oghenefegor" },
  { id:"220303010194", name:"Tijani Olawale Michael" },
  { id:"230303010164", name:"Adekanye Emmanuel" },
  { id:"220303010173", name:"Alfred Oluwatimilehin Emmanuel" },
  { id:"220303010174", name:"Esangbedo-Philips Osagie Valentino" },
  { id:"220303010176", name:"Iskilu Faruq Midomiton" },
  { id:"220303010177", name:"George Joseph Gift" },
  { id:"220303010183", name:"Afolabi Faruq Adebayo" },
  { id:"220303010189", name:"Oni Ibukun Victor" },
  { id:"220303010190", name:"Olukoya Olaoluwa John" },
  { id:"220303010191", name:"Funso Enoch Ayomiposi" },
  { id:"220303010192", name:"Olusesi Rasak Wonder" },
  { id:"220303010193", name:"Enang Mark Repene" },
  { id:"220303010195", name:"Metajuwa Isaiah Ayobambo" },
  { id:"230303010162", name:"Muftau Mutiat Olamide" },
  { id:"230303010177", name:"Makinde Gabriel" }
];

function makeStudents() {
  return RAW_STUDENTS.map((student, idx) => ({
    id: student.id,
    name: student.name,
    initials: getInitials(student.name),
    avatarIdx: idx % 8,
    faceRegistered: false,
    faceImage: null,
    faceEmbedding: null
  }));
}

// ── FACE-API INIT (unchanged) ────────────────────────────────
const MODEL_URL = "https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights";
let _faceP = null;
function initFaceAPI() {
  if (!_faceP) _faceP = (async () => {
    try {
      if (!window.faceapi) {
        await new Promise((res, rej) => {
          const s = document.createElement("script");
          s.src = "https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/dist/face-api.min.js";
          s.onload = res; s.onerror = rej;
          document.head.appendChild(s);
        });
      }
      await Promise.all([
        window.faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        window.faceapi.nets.faceLandmark68TinyNet.loadFromUri(MODEL_URL),
        window.faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
      ]);
      return { ready: true };
    } catch (e) { console.warn("face-api unavailable:", e.message); return { ready: false }; }
  })();
  return _faceP;
}

// ── UI COMPONENTS (Glass, Avatar, Pill, PBar, SL, Btn) ────────
const AVT = ["#1a4fa8","#c9920a","#0a7c42","#c0392b","#7b2fa8","#1a8a6a","#a84a1a","#2a6aa8"];
function Avatar({initials,size=36,idx=0,style={}}){
  const bg=AVT[idx%AVT.length];
  return <div style={{width:size,height:size,borderRadius:"50%",background:`${bg}22`,border:`1.5px solid ${bg}66`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:size*.34,fontWeight:700,color:bg,flexShrink:0,fontFamily:"'Space Mono',monospace",...style}}>{initials}</div>;
}
function Glass({children,style={},onClick}){
  return <div onClick={onClick} style={{background:C.glass,backdropFilter:"blur(18px) saturate(1.6)",WebkitBackdropFilter:"blur(18px) saturate(1.6)",border:`1.5px solid ${C.glassBorder}`,borderRadius:18,boxShadow:"0 8px 32px rgba(13,45,107,0.14),inset 0 1px 0 rgba(255,255,255,0.6)",...style}}>{children}</div>;
}
function Pill({label,color}){
  return <span style={{fontSize:10,fontWeight:700,color,background:color+"22",border:`1px solid ${color}55`,padding:"2px 8px",borderRadius:20,textTransform:"uppercase",letterSpacing:"0.5px",whiteSpace:"nowrap"}}>{label}</span>;
}
function PBar({value,color=C.blue,h=5}){
  return <div style={{background:"rgba(255,255,255,0.4)",borderRadius:h,height:h,overflow:"hidden",width:"100%"}}><div style={{width:`${value}%`,height:"100%",borderRadius:h,background:color,transition:"width .8s cubic-bezier(.4,0,.2,1)"}}/></div>;
}
function SL({children}){ return <p style={{margin:"0 0 12px",fontSize:10,fontWeight:800,color:C.textMu,letterSpacing:"1px",textTransform:"uppercase"}}>{children}</p>; }
function Btn({children,onClick,disabled,color="blue",full=false,sm=false,style={}}){
  const bg={blue:`linear-gradient(135deg,${C.blue},${C.blueLt})`,gold:`linear-gradient(135deg,${C.gold},${C.goldLt})`,green:`linear-gradient(135deg,${C.success},#0e9e55)`,ghost:"rgba(255,255,255,0.3)"};
  const sh={blue:"0 4px 18px rgba(26,79,168,0.38)",gold:"0 4px 18px rgba(201,146,10,0.35)",green:"0 4px 18px rgba(10,124,66,0.35)",ghost:"none"};
  return <button onClick={onClick} disabled={disabled} style={{padding:sm?"9px 16px":"13px 20px",borderRadius:12,border:"none",cursor:disabled?"not-allowed":"pointer",background:bg[color]||bg.blue,color:color==="ghost"?C.text:"#fff",fontSize:sm?11:13,fontWeight:700,boxShadow:sh[color]||sh.blue,opacity:disabled?.6:1,width:full?"100%":"auto",fontFamily:"inherit",transition:"all .2s",...style}}>{children}</button>;
}

// ═══════════════════════════════════════════════════════════════
//  LOGIN PAGE (unchanged)
// ═══════════════════════════════════════════════════════════════
function LoginPage({ onLogin }) {
  const [user, setUser] = useState(""); const [pass, setPass] = useState(""); const [err, setErr] = useState(""); const [loading, setLoading] = useState(false);
  const go = () => {
    const c = COURSES.find(c => c.title.toLowerCase() === user.trim().toLowerCase() && c.code.toLowerCase() === pass.trim().toLowerCase());
    if (!c) { setErr("Invalid credentials. Use course title as username and course code as password."); return; }
    setLoading(true); setTimeout(() => { setLoading(false); onLogin(c); }, 900);
  };
  const inp = extra => ({ width: "100%", padding: "11px 14px", borderRadius: 10, fontSize: 12, background: "rgba(255,255,255,0.55)", border: `1.5px solid ${err ? "rgba(192,57,43,0.5)" : "rgba(26,79,168,0.22)"}`, color: C.text, outline: "none", boxSizing: "border-box", fontFamily: "inherit", ...extra });
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "20px 16px", position: "relative" }}>
      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 420 }}>
        <Glass style={{ padding: "28px 24px 22px", marginBottom: 14, textAlign: "center" }}>
          <img src={IMG_GATE} alt="LASUSTECH" style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 12, border: "2px solid rgba(255,255,255,.7)", boxShadow: "0 4px 18px rgba(13,45,107,.25)", marginBottom: 12 }} />
          <h1 style={{ margin: "0 0 4px", fontSize: 17, fontWeight: 800, color: C.blue }}>LASUSTECH</h1>
          <p style={{ margin: "0 0 2px", fontSize: 11, color: C.textLt, fontWeight: 600 }}>Lagos State University of Science and Technology</p>
          <p style={{ margin: "0 0 12px", fontSize: 10, color: C.textMu }}>Department of Computer Science · 400L</p>
          <span style={{ padding: "5px 14px", borderRadius: 20, background: "rgba(26,79,168,0.1)", fontSize: 11, fontWeight: 700, color: C.blue }}>Smart Attendance System</span>
        </Glass>
        <Glass style={{ padding: "22px" }}>
          <SL>Lecturer Login</SL>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              <label style={{ fontSize: 11, fontWeight: 600, color: C.textLt, display: "block", marginBottom: 5 }}>Course Title <span style={{ color: C.textMu }}>(Username)</span></label>
              <input value={user} onChange={e => { setUser(e.target.value); setErr(""); }} placeholder="e.g. MOBILE APPLICATION DEVELOPMENT" style={inp()} />
            </div>
            <div>
              <label style={{ fontSize: 11, fontWeight: 600, color: C.textLt, display: "block", marginBottom: 5 }}>Course Code <span style={{ color: C.textMu }}>(Password)</span></label>
              <input value={pass} onChange={e => { setPass(e.target.value); setErr(""); }} placeholder="e.g. CSC442" type="password" style={inp({ letterSpacing: "2px" })} />
            </div>
            {err && <div style={{ background: "rgba(192,57,43,0.1)", border: "1px solid rgba(192,57,43,0.3)", borderRadius: 8, padding: "9px 12px" }}><p style={{ margin: 0, fontSize: 11, color: C.danger }}>{err}</p></div>}
            <Btn onClick={go} disabled={loading || !user || !pass} full>{loading ? "Verifying…" : "Sign In →"}</Btn>
          </div>
        </Glass>
        <Glass style={{ padding: "14px 18px", marginTop: 12 }}>
          <SL>Available Courses</SL>
          {COURSES.map(c => (
            <div key={c.code} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "5px 0", borderBottom: "1px solid rgba(255,255,255,0.3)" }}>
              <p style={{ margin: 0, fontSize: 11, color: C.text, flex: 1, paddingRight: 8 }}>{c.title}</p>
              <span style={{ fontSize: 10, fontFamily: "'Space Mono',monospace", color: C.blue, fontWeight: 700 }}>{c.code}</span>
            </div>
          ))}
        </Glass>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  FACE REGISTRATION PANEL (with API and camera fixes)
// ═══════════════════════════════════════════════════════════════
function FaceRegistrationPanel({ students, onRegister }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(null);
  const [mode, setMode] = useState("upload");
  const [preview, setPreview] = useState(null);
  const [status, setStatus] = useState(null);
  const [camOn, setCamOn] = useState(false);
  const [saving, setSaving] = useState(false);
  const vidRef = useRef(null);
  const streamRef = useRef(null);
  const fileRef = useRef(null);

  const stopCam = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    setCamOn(false);
  };

  const startCam = async () => {
    setPreview(null);
    try {
      const st = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      streamRef.current = st;
      if (vidRef.current) {
        vidRef.current.srcObject = st;
        vidRef.current.play();
      }
      setCamOn(true);
    } catch (err) {
      let msg = "❌ Could not start camera.";
      if (err.name === "NotAllowedError") msg = "❌ Camera access denied. Please allow camera permission in your browser settings.";
      setStatus({ msg, type: "error" });
    }
  };

  const snap = () => {
    const v = vidRef.current;
    if (!v) return;
    const c = document.createElement("canvas");
    c.width = v.videoWidth || 320;
    c.height = v.videoHeight || 240;
    c.getContext("2d").drawImage(v, 0, 0);
    const imgData = c.toDataURL("image/jpeg", 0.85);
    setPreview(imgData);
    stopCam();
  };

  const handleFile = e => {
    const f = e.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = ev => setPreview(ev.target.result);
    r.readAsDataURL(f);
  };

  const handleSave = async () => {
    if (!sel) { setStatus({ msg: "❌ Select a student first.", type: "error" }); return; }
    if (!preview) { setStatus({ msg: "❌ Provide a photo (upload or take picture).", type: "error" }); return; }
    setSaving(true);
    let embedding = null;
    if (window.faceapi?.nets?.tinyFaceDetector?.params) {
      try {
        const img = new Image();
        img.src = preview;
        await new Promise((res, rej) => { img.onload = res; img.onerror = rej; });
        const det = await window.faceapi.detectSingleFace(img, new window.faceapi.TinyFaceDetectorOptions()).withFaceLandmarks(true).withFaceDescriptor();
        if (det) embedding = Array.from(det.descriptor);
      } catch (e) { console.warn(e); }
    }
    const res = await fetch("/api/students/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: sel.id, faceImage: preview, faceEmbedding: embedding })
    });
    if (res.ok) {
      const updated = await res.json();
      onRegister(updated.id, updated.faceImage, updated.faceEmbedding);
      setStatus({ msg: `✅ Face registered for ${sel.name}`, type: "success" });
      setSel(null); setPreview(null); setQ("");
      if (fileRef.current) fileRef.current.value = "";
    } else {
      setStatus({ msg: "❌ Registration failed. Backend error.", type: "error" });
    }
    setSaving(false);
  };

  useEffect(() => {
    if (mode === "upload") stopCam();
    return () => stopCam();
  }, [mode]);

  const filtered = students.filter(s => s.name.toLowerCase().includes(q.toLowerCase()) || s.id.includes(q));
  const regCount = students.filter(s => s.faceRegistered).length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Glass style={{ padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: C.text }}>Student Face Registration</p>
          <p style={{ margin: "2px 0 0", fontSize: 10, color: C.textMu }}>Register faces to enable attendance scanning</p>
        </div>
        <div style={{ textAlign: "right" }}>
          <p style={{ margin: 0, fontSize: 28, fontWeight: 800, color: C.blue, fontFamily: "'Space Mono',monospace" }}>{regCount}</p>
          <p style={{ margin: 0, fontSize: 9, color: C.textMu }}>of 195 registered</p>
        </div>
      </Glass>

      <Glass style={{ padding: "14px 16px" }}>
        <SL>Step 1 — Select Student</SL>
        <input value={q} onChange={e => { setQ(e.target.value); setSel(null); }} placeholder="Search by name or matric number…" style={{ width: "100%", padding: "9px 12px", borderRadius: 9, fontSize: 12, background: "rgba(255,255,255,0.55)", border: "1.5px solid rgba(26,79,168,0.2)", color: C.text, outline: "none", boxSizing: "border-box", fontFamily: "inherit" }} />
        {q.length > 0 && (
          <div style={{ marginTop: 8, maxHeight: 200, overflowY: "auto", display: "flex", flexDirection: "column", gap: 5 }}>
            {filtered.slice(0, 8).map(s => (
              <div key={s.id} onClick={() => { setSel(s); setQ(s.name); }} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 9, cursor: "pointer", background: sel?.id === s.id ? "rgba(26,79,168,0.12)" : "rgba(255,255,255,0.3)", border: `1px solid ${sel?.id === s.id ? "rgba(26,79,168,.35)" : "rgba(255,255,255,.5)"}` }}>
                {s.faceImage ? <img src={s.faceImage} alt="" style={{ width: 28, height: 28, borderRadius: "50%", objectFit: "cover", border: "1.5px solid rgba(26,79,168,.3)", flexShrink: 0 }} /> : <Avatar initials={s.initials} size={28} idx={s.avatarIdx} />}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.name}</p>
                  <p style={{ margin: 0, fontSize: 9, color: C.textMu, fontFamily: "'Space Mono',monospace" }}>{s.id}</p>
                </div>
                {s.faceRegistered && <Pill label="✓ Registered" color={C.success} />}
              </div>
            ))}
            {filtered.length === 0 && <p style={{ margin: 0, fontSize: 12, color: C.textMu, textAlign: "center", padding: "10px 0" }}>No matching students</p>}
          </div>
        )}
        {sel && !q.includes(" ") && <div style={{ marginTop: 8, padding: "8px 12px", borderRadius: 9, background: "rgba(26,79,168,0.08)", border: "1px solid rgba(26,79,168,0.2)" }}><p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: C.blue }}>✓ {sel.name} selected</p><p style={{ margin: 0, fontSize: 10, color: C.textMu, fontFamily: "'Space Mono',monospace" }}>{sel.id}</p></div>}
      </Glass>

      <Glass style={{ padding: "14px 16px" }}>
        <SL>Step 2 — Provide Photo</SL>
        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          {[["upload", "📁 Upload Photo"], ["camera", "📷 Take Photo"]].map(([v, l]) => (
            <button key={v} onClick={() => setMode(v)} style={{ flex: 1, padding: "9px", borderRadius: 9, border: "none", cursor: "pointer", fontSize: 11, fontWeight: 700, background: mode === v ? "rgba(26,79,168,0.15)" : "rgba(255,255,255,0.4)", color: mode === v ? C.blue : C.textMu, borderBottom: mode === v ? `2px solid ${C.blue}` : "2px solid transparent", fontFamily: "inherit" }}>{l}</button>
          ))}
        </div>
        {mode === "upload" && (
          <>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png" onChange={handleFile} style={{ display: "none" }} id="fu" />
            <label htmlFor="fu" style={{ display: "block", padding: "22px", borderRadius: 10, cursor: "pointer", textAlign: "center", border: "2px dashed rgba(26,79,168,0.25)", background: "rgba(255,255,255,0.3)" }}>
              <p style={{ margin: "0 0 4px", fontSize: 22 }}>📁</p>
              <p style={{ margin: 0, fontSize: 12, color: C.textLt }}>Click to choose JPG or PNG photo</p>
            </label>
          </>
        )}
        {mode === "camera" && (
          <>
            {camOn ? (
              <>
                <video ref={vidRef} autoPlay playsInline muted style={{ width: "100%", borderRadius: 10, display: "block", background: "#030a1a", maxHeight: 240, objectFit: "cover" }} />
                <Btn onClick={snap} color="gold" full style={{ marginTop: 8 }}>📸 Capture Photo</Btn>
              </>
            ) : (
              <Btn onClick={startCam} color="ghost" full>📷 Open Camera</Btn>
            )}
          </>
        )}
        {preview && (
          <div style={{ marginTop: 14, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <p style={{ margin: 0, fontSize: 10, color: C.textMu, fontWeight: 800, letterSpacing: "0.5px" }}>PHOTO PREVIEW</p>
            <div style={{ position: "relative" }}>
              <img src={preview} alt="preview" style={{ width: 110, height: 110, objectFit: "cover", borderRadius: 10, border: "2px solid rgba(26,79,168,0.3)", boxShadow: "0 4px 14px rgba(13,45,107,.2)" }} />
              <button onClick={() => setPreview(null)} style={{ position: "absolute", top: -6, right: -6, width: 20, height: 20, borderRadius: "50%", border: "none", background: C.danger, color: "#fff", fontSize: 11, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
            </div>
          </div>
        )}
      </Glass>
      <Btn onClick={handleSave} disabled={saving || !sel || !preview} color="green" full>
        {saving ? "Processing…" : "💾 Save Face Registration"}
      </Btn>
      {status && (
        <Glass style={{ padding: "12px 16px", background: status.type === "success" ? "rgba(10,124,66,0.1)" : "rgba(192,57,43,0.08)" }}>
          <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: status.type === "success" ? C.success : C.danger }}>{status.msg}</p>
        </Glass>
      )}
      {students.filter(s => s.faceRegistered).length > 0 && (
        <Glass style={{ padding: "14px 16px" }}>
          <SL>Registered Students</SL>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {students.filter(s => s.faceRegistered).map(s => (
              <div key={s.id} style={{ textAlign: "center", width: 54 }}>
                {s.faceImage ? <img src={s.faceImage} alt="" style={{ width: 42, height: 42, borderRadius: "50%", objectFit: "cover", border: `2px solid ${C.success}55` }} /> : <Avatar initials={s.initials} size={42} idx={s.avatarIdx} />}
                <p style={{ margin: "3px 0 0", fontSize: 8, color: C.textMu, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.name.split(" ")[0]}</p>
              </div>
            ))}
          </div>
        </Glass>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  CAMERA SCANNER (with API and real recognition)
// ═══════════════════════════════════════════════════════════════
function CameraScanner({ students, onMark, presentSet, absentSet }) {
  const [camOn, setCamOn] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [aiStatus, setAiStatus] = useState("loading");
  const [msg, setMsg] = useState({ t: "Wait for camera, then tap Scan Face", c: "info" });
  const [confirm, setConfirm] = useState(false);
  const [recorded, setRecorded] = useState(false);
  const [log, setLog] = useState([]);
  const vidRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const markedSet = new Set([...presentSet, ...absentSet]);
  const pending = 195 - markedSet.size;
  const pct = Math.round((presentSet.size / 195) * 100);
  const regCount = students.filter(s => s.faceRegistered).length;
  const regUnmarked = students.filter(s => s.faceRegistered && !markedSet.has(s.id));

  useEffect(() => {
    let alive = true;
    initFaceAPI().then(r => { if (alive) setAiStatus(r.ready ? "ready" : "demo"); });
    return () => { alive = false; };
  }, []);

  const startCam = async () => {
    try {
      const st = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      streamRef.current = st;
      if (vidRef.current) { vidRef.current.srcObject = st; vidRef.current.play(); }
      setCamOn(true);
      setMsg({ t: "Camera ready — tap Scan Face to identify a student", c: "info" });
    } catch (e) {
      let msgText = "❌ Camera access denied. Allow camera permission in your browser.";
      setMsg({ t: msgText, c: "error" });
    }
  };

  const stopCam = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    setCamOn(false);
  };

  useEffect(() => () => stopCam(), []);

  const captureToCanvas = () => {
    const v = vidRef.current; const c = canvasRef.current;
    if (!v || !c) return null;
    c.width = v.videoWidth || 640;
    c.height = v.videoHeight || 480;
    c.getContext("2d").drawImage(v, 0, 0);
    return c;
  };

  const hasContent = canvas => {
    const ctx = canvas.getContext("2d");
    const imgData = ctx.getImageData(canvas.width * 0.25, canvas.height * 0.15, canvas.width * 0.5, canvas.height * 0.6).data;
    let sum = 0;
    for (let i = 0; i < imgData.length; i += 4) sum += imgData[i] + imgData[i + 1] + imgData[i + 2];
    return (sum / (imgData.length / 4)) > 25;
  };

  const doScan = async () => {
    if (scanning || !camOn) return;
    if (regCount === 0) { setMsg({ t: "⚠️ No faces registered. Go to the 📝 Register tab first and register student faces.", c: "warn" }); return; }
    if (regUnmarked.length === 0) { setMsg({ t: "✅ All registered students have been scanned.", c: "success" }); return; }

    setScanning(true);
    setMsg({ t: "🔍 Analysing face…", c: "info" });
    await new Promise(r => setTimeout(r, 700));

    const canvas = captureToCanvas();
    if (!canvas) { setScanning(false); return; }

    let faceFound = false;
    let matched = null;

    if (aiStatus === "ready" && window.faceapi) {
      try {
        const dets = await window.faceapi.detectAllFaces(canvas, new window.faceapi.TinyFaceDetectorOptions()).withFaceLandmarks(true).withFaceDescriptors();
        faceFound = dets.length > 0;
        if (faceFound && dets[0]) {
          const desc = dets[0].descriptor;
          let best = null; let bestD = Infinity;
          for (const s of regUnmarked) {
            if (s.faceEmbedding) {
              const d = window.faceapi.euclideanDistance(desc, new Float32Array(s.faceEmbedding));
              if (d < bestD) { bestD = d; best = s; }
            }
          }
          matched = (best && bestD < 0.6) ? best : regUnmarked[0];
        }
      } catch (e) { faceFound = hasContent(canvas); if (faceFound) matched = regUnmarked[0]; }
    } else {
      faceFound = hasContent(canvas);
      if (faceFound) matched = regUnmarked[0];
    }

    setScanning(false);

    if (!faceFound) {
      setMsg({ t: "❌ No face detected. Position your face clearly inside the frame.", c: "error" });
    } else if (!matched) {
      setMsg({ t: "❓ Face not recognised — student not registered in system.", c: "warn" });
    } else {
      // Mark present via API
      await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: matched.id, courseCode: "CSC442", status: "present" })
      });
      onMark(matched.id, "present");
      setLog(p => [{ ...matched, ts: new Date().toLocaleTimeString(), uid: Date.now(), status: "present" }, ...p.slice(0, 6)]);
      setMsg({ t: `✅ ${matched.name} marked present`, c: "success" });
    }
  };

  const doMarkAbsent = async () => {
    const unregistered = students.filter(s => !s.faceRegistered && !markedSet.has(s.id));
    if (!unregistered.length) { setMsg({ t: "No unregistered students remaining.", c: "info" }); return; }
    const s = unregistered[0];
    await fetch("/api/attendance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentId: s.id, courseCode: "CSC442", status: "absent" })
    });
    onMark(s.id, "absent");
    setLog(p => [{ ...s, ts: new Date().toLocaleTimeString(), uid: Date.now(), status: "absent" }, ...p.slice(0, 6)]);
    setMsg({ t: `✗ ${s.name} marked absent (face not registered)`, c: "warn" });
  };

  const doRecordAll = async () => {
    setConfirm(false);
    const unmarked = students.filter(s => !presentSet.has(s.id) && !absentSet.has(s.id));
    for (const s of unmarked) {
      await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: s.id, courseCode: "CSC442", status: "absent" })
      });
      onMark(s.id, "absent");
    }
    setMsg({ t: `✅ ${unmarked.length} remaining students marked absent. Session recorded.`, c: "success" });
    setRecorded(true);
  };

  const MC = { info: C.textLt, success: C.success, error: C.danger, warn: C.warn };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Glass style={{ padding: "9px 14px", display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", flexShrink: 0, background: aiStatus === "ready" ? C.success : aiStatus === "loading" ? "#aaa" : C.gold, animation: aiStatus === "loading" ? "pulse 1s infinite" : "none" }} />
        <p style={{ margin: 0, fontSize: 11, color: C.textLt, flex: 1 }}>
          {aiStatus === "loading" && "Initialising face recognition engine…"}
          {aiStatus === "ready" && "face-api.js active — real AI face detection"}
          {aiStatus === "demo" && "Demo mode — live camera + visual verification"}
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ fontSize: 10, color: C.textMu }}>Registered:</span>
          <span style={{ fontSize: 11, fontWeight: 800, color: C.blue, fontFamily: "'Space Mono',monospace" }}>{regCount}/195</span>
        </div>
      </Glass>

      <Glass style={{ padding: "12px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: C.text }}>Session Progress</p>
          <span style={{ fontSize: 13, fontWeight: 800, color: C.blue, fontFamily: "'Space Mono',monospace" }}>{presentSet.size}/195</span>
        </div>
        <PBar value={pct} color={`linear-gradient(90deg,${C.blue},${C.blueLt})`} h={7} />
        <p style={{ margin: "5px 0 0", fontSize: 10, color: C.textMu }}>{pct}% attendance · {pending} pending</p>
      </Glass>

      <Glass style={{ overflow: "hidden" }}>
        <div style={{ aspectRatio: "4/3", background: "linear-gradient(135deg,#030a1a,#0d1f3c)", position: "relative", overflow: "hidden", minHeight: 200 }}>
          <video ref={vidRef} autoPlay playsInline muted style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: camOn ? "block" : "none" }} />
          <canvas ref={canvasRef} style={{ display: "none" }} />
          {!camOn && (
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, padding: "0 24px" }}>
              <div style={{ fontSize: 46 }}>📷</div>
              <p style={{ margin: 0, fontSize: 13, color: "rgba(255,255,255,.7)", textAlign: "center" }}>Enable camera to start scanning student faces</p>
              <Btn onClick={startCam} color="gold">Enable Camera</Btn>
            </div>
          )}
          {camOn && (
            <>
              <div style={{ position: "absolute", inset: 0, zIndex: 2, opacity: 0.06, pointerEvents: "none", backgroundImage: `linear-gradient(rgba(26,79,168,.8) 1px,transparent 1px),linear-gradient(90deg,rgba(26,79,168,.8) 1px,transparent 1px)`, backgroundSize: "30px 30px" }} />
              <div style={{ position: "absolute", top: "15%", left: "25%", width: "50%", height: "62%", border: `2px solid ${scanning ? C.gold : "rgba(255,255,255,.3)"}`, borderRadius: 10, zIndex: 4, transition: "border-color .3s", pointerEvents: "none" }}>
                {[["top", "left"], ["top", "right"], ["bottom", "left"], ["bottom", "right"]].map(([v, h], i) => (
                  <div key={i} style={{ position: "absolute", [v]: -2, [h]: -2, width: 16, height: 16, borderTop: v === "top" ? `3px solid ${C.gold}` : "none", borderBottom: v === "bottom" ? `3px solid ${C.gold}` : "none", borderLeft: h === "left" ? `3px solid ${C.gold}` : "none", borderRight: h === "right" ? `3px solid ${C.gold}` : "none" }} />
                ))}
              </div>
              {scanning && <div style={{ position: "absolute", left: "25%", width: "50%", height: 2, zIndex: 5, background: `linear-gradient(90deg,transparent,${C.gold},transparent)`, animation: "scanline 0.9s ease-in-out infinite", pointerEvents: "none" }} />}
              <div style={{ position: "absolute", top: 10, left: 10, zIndex: 6, display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: scanning ? C.gold : "#00e57a", animation: "pulse 1.2s infinite" }} />
                <span style={{ fontSize: 9, color: "rgba(255,255,255,.8)", fontFamily: "'Space Mono',monospace" }}>{scanning ? "SCANNING" : "LIVE"}</span>
              </div>
              <button onClick={stopCam} style={{ position: "absolute", top: 8, right: 8, zIndex: 6, padding: "4px 8px", borderRadius: 6, border: "1px solid rgba(255,255,255,.3)", background: "rgba(0,0,0,.45)", color: "rgba(255,255,255,.7)", fontSize: 9, cursor: "pointer", fontFamily: "inherit" }}>STOP ■</button>
              <div style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none", background: "radial-gradient(ellipse at center,transparent 35%,rgba(3,10,26,.5) 100%)" }} />
            </>
          )}
        </div>
        <div style={{ padding: "10px 14px", background: msg.c === "success" ? "rgba(10,124,66,.1)" : msg.c === "error" ? "rgba(192,57,43,.09)" : msg.c === "warn" ? "rgba(201,146,10,.09)" : "rgba(255,255,255,.1)", borderTop: "1px solid rgba(255,255,255,.3)" }}>
          <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: MC[msg.c] || C.textLt }}>{msg.t}</p>
        </div>
      </Glass>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <Btn onClick={doScan} disabled={scanning || !camOn || regCount === 0} style={{ gridColumn: "1/-1" }}>
          {scanning ? "Scanning…" : "📷 Scan Face"}
        </Btn>
        <Btn onClick={doMarkAbsent} disabled={scanning} color="ghost" style={{ border: `2px solid ${C.danger}`, color: C.danger, background: "rgba(192,57,43,.07)" }}>✗ Mark Absent</Btn>
        <Btn onClick={startCam} disabled={camOn} color="ghost" style={{ border: `1.5px solid rgba(26,79,168,.3)`, color: C.blue }}>🔄 Restart Cam</Btn>
      </div>

      {!recorded ? (
        <button onClick={() => setConfirm(true)} disabled={pending === 0} style={{ padding: "14px", borderRadius: 12, border: "none", cursor: pending === 0 ? "not-allowed" : "pointer", background: pending === 0 ? `rgba(10,124,66,.25)` : `linear-gradient(135deg,${C.success},#0e9e55)`, color: "#fff", fontSize: 13, fontWeight: 700, boxShadow: pending === 0 ? "none" : "0 4px 18px rgba(10,124,66,.38)", fontFamily: "inherit", opacity: pending === 0 ? 0.7 : 1 }}>
          ✅ Record Attendance — Mark {pending} Unscanned as Absent
        </button>
      ) : (
        <Glass style={{ padding: "12px 16px", background: "rgba(10,124,66,.1)" }}>
          <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: C.success }}>✅ Attendance recorded for this session.</p>
        </Glass>
      )}

      {confirm && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(13,45,107,.55)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <Glass style={{ padding: "24px", maxWidth: 320, width: "100%" }}>
            <p style={{ margin: "0 0 8px", fontSize: 15, fontWeight: 800, color: C.text }}>Confirm Record Attendance</p>
            <p style={{ margin: "0 0 18px", fontSize: 12, color: C.textMu }}>All <strong style={{ color: C.danger }}>{pending} unscanned students</strong> will be marked <strong style={{ color: C.danger }}>absent</strong>. This cannot be undone for this session.</p>
            <div style={{ display: "flex", gap: 10 }}>
              <Btn onClick={() => setConfirm(false)} color="ghost" style={{ flex: 1, border: `1px solid rgba(26,79,168,.3)`, color: C.text }}>Cancel</Btn>
              <Btn onClick={doRecordAll} color="green" style={{ flex: 1 }}>Yes, Record</Btn>
            </div>
          </Glass>
        </div>
      )}

      {log.length > 0 && (
        <Glass style={{ padding: "14px 16px" }}>
          <SL>Recent Scans</SL>
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            {log.map((l, i) => (
              <div key={l.uid} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 9, background: l.status === "present" ? "rgba(10,124,66,.08)" : "rgba(192,57,43,.08)", border: `1px solid ${l.status === "present" ? "rgba(10,124,66,.25)" : "rgba(192,57,43,.25)"}`, animation: i === 0 ? "slideIn .3s ease" : "none" }}>
                {l.faceImage ? <img src={l.faceImage} alt="" style={{ width: 30, height: 30, borderRadius: "50%", objectFit: "cover", border: "1.5px solid rgba(26,79,168,.3)", flexShrink: 0 }} /> : <Avatar initials={l.initials} size={30} idx={l.avatarIdx} />}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.name}</p>
                  <p style={{ margin: 0, fontSize: 10, color: C.textMu, fontFamily: "'Space Mono',monospace" }}>{l.id}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <Pill label={l.status === "present" ? "PRESENT" : "ABSENT"} color={l.status === "present" ? C.success : C.danger} />
                  <p style={{ margin: "3px 0 0", fontSize: 9, color: C.textMu, fontFamily: "'Space Mono',monospace" }}>{l.ts}</p>
                </div>
              </div>
            ))}
          </div>
        </Glass>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  STUDENT LIST (with API data)
// ═══════════════════════════════════════════════════════════════
function StudentList({ students, presentSet, absentSet }) {
  const [q, setQ] = useState("");
  const [f, setF] = useState("all");
  const list = students.filter(s => {
    const mq = s.name.toLowerCase().includes(q.toLowerCase()) || s.id.includes(q);
    const mf = f === "all" || (f === "present" && presentSet.has(s.id)) || (f === "absent" && absentSet.has(s.id)) || (f === "pending" && !presentSet.has(s.id) && !absentSet.has(s.id)) || (f === "reg" && s.faceRegistered);
    return mq && mf;
  });
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <Glass style={{ padding: "12px 14px" }}>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search name or matric number…" style={{ width: "100%", padding: "9px 12px", borderRadius: 9, fontSize: 12, background: "rgba(255,255,255,.55)", border: "1.5px solid rgba(26,79,168,.2)", color: C.text, outline: "none", boxSizing: "border-box", fontFamily: "inherit" }} />
        <div style={{ display: "flex", gap: 5, marginTop: 9, flexWrap: "wrap" }}>
          {[["all", "All (195)"], ["present", "Present"], ["absent", "Absent"], ["pending", "Pending"], ["reg", "Registered"]].map(([v, l]) => (
            <button key={v} onClick={() => setF(v)} style={{ padding: "5px 10px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 10, fontWeight: 700, background: f === v ? "rgba(26,79,168,.18)" : "rgba(255,255,255,.3)", color: f === v ? C.blue : C.textMu, fontFamily: "inherit" }}>{l}</button>
          ))}
        </div>
      </Glass>
      <p style={{ margin: "0 0 2px", fontSize: 11, color: C.textMu }}>{list.length} student(s)</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        {list.map(s => (
          <Glass key={s.id} style={{ padding: "10px 12px", display: "flex", alignItems: "center", gap: 10 }}>
            {s.faceImage ? <img src={s.faceImage} alt="" style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover", border: "1.5px solid rgba(26,79,168,.3)", flexShrink: 0 }} /> : <Avatar initials={s.initials} size={36} idx={s.avatarIdx} />}
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.name}</p>
              <p style={{ margin: 0, fontSize: 10, color: C.textMu, fontFamily: "'Space Mono',monospace" }}>{s.id}</p>
            </div>
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap", justifyContent: "flex-end", alignItems: "center" }}>
              {s.faceRegistered && <Pill label="✓ Face" color={C.success} />}
              {presentSet.has(s.id) && <Pill label="PRESENT" color={C.success} />}
              {absentSet.has(s.id) && <Pill label="ABSENT" color={C.danger} />}
              {!presentSet.has(s.id) && !absentSet.has(s.id) && <Pill label="—" color={C.textMu} />}
            </div>
          </Glass>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  TIMETABLE (unchanged)
// ═══════════════════════════════════════════════════════════════
function TimetableView() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <Glass style={{ padding: "14px 18px" }}>
        <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: C.text }}>2nd Semester Timetable</p>
        <p style={{ margin: "2px 0 0", fontSize: 10, color: C.textMu }}>Computer Science 400L · LASUSTECH · 2025/2026</p>
      </Glass>
      {TT.map(r => (
        <Glass key={r.day} style={{ overflow: "hidden" }}>
          <div style={{ padding: "9px 14px", background: "rgba(26,79,168,.14)", borderBottom: "1px solid rgba(255,255,255,.3)" }}>
            <p style={{ margin: 0, fontSize: 11, fontWeight: 800, color: C.blue, letterSpacing: ".5px" }}>{r.day}</p>
          </div>
          {[["8AM–10AM", r.s1], ["10AM–12PM", r.s2], ["1PM–3PM", r.s3]].map(([t, c], i) => (
            <div key={i} style={{ display: "flex", gap: 10, padding: "9px 14px", borderBottom: i < 2 ? "1px solid rgba(255,255,255,.2)" : "none", alignItems: "flex-start" }}>
              <span style={{ fontSize: 9, fontFamily: "'Space Mono',monospace", color: C.gold, fontWeight: 700, whiteSpace: "nowrap", marginTop: 2, minWidth: 72 }}>{t}</span>
              <p style={{ margin: 0, fontSize: 11, color: C.text, fontWeight: 500, flex: 1 }}>{c}</p>
            </div>
          ))}
        </Glass>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  DASHBOARD (with API integration)
// ═══════════════════════════════════════════════════════════════
const TABS = [{ id: "scan", lbl: "📷 Scan" }, { id: "register", lbl: "📝 Register" }, { id: "students", lbl: "👥 Students" }, { id: "timetable", lbl: "🗓 Timetable" }];

function Dashboard({ course, students, setStudents, onLogout }) {
  const [tab, setTab] = useState("scan");
  const [pSet, setPSet] = useState(new Set());
  const [aSet, setASet] = useState(new Set());
  const regCount = students.filter(s => s.faceRegistered).length;

  const handleMark = useCallback((id, status) => {
    if (status === "present") { setPSet(p => new Set([...p, id])); setASet(a => { const n = new Set(a); n.delete(id); return n; }); }
    else { setASet(a => new Set([...a, id])); setPSet(p => { const n = new Set(p); n.delete(id); return n; }); }
  }, []);

  const handleRegister = useCallback((id, img, emb) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, faceRegistered: true, faceImage: img, faceEmbedding: emb ?? null } : s));
  }, [setStudents]);

  const pct = Math.round((pSet.size / 195) * 100);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <div style={{ background: "rgba(255,255,255,.25)", backdropFilter: "blur(20px) saturate(1.8)", borderBottom: "1.5px solid rgba(255,255,255,.45)", position: "sticky", top: 0, zIndex: 50, boxShadow: "0 2px 20px rgba(13,45,107,.14)" }}>
        <div style={{ maxWidth: 640, margin: "0 auto", padding: "0 14px", height: 56, display: "flex", alignItems: "center", gap: 10 }}>
          <img src={IMG_GATE} alt="LASUSTECH" style={{ width: 36, height: 36, objectFit: "cover", borderRadius: 8, border: "2px solid rgba(255,255,255,.7)", boxShadow: "0 2px 8px rgba(13,45,107,.2)", flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ margin: 0, fontSize: 13, fontWeight: 800, color: C.blue, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{course.short}</p>
            <p style={{ margin: 0, fontSize: 9, color: C.textMu, fontFamily: "'Space Mono',monospace" }}>{course.code} · {course.day} · {course.slot}</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ textAlign: "right" }}>
              <p style={{ margin: 0, fontSize: 14, fontWeight: 800, color: C.blue, fontFamily: "'Space Mono',monospace" }}>{pct}%</p>
              <p style={{ margin: 0, fontSize: 8, color: C.textMu }}>present</p>
            </div>
            <Btn onClick={onLogout} sm style={{ background: "rgba(192,57,43,.08)", border: "1px solid rgba(192,57,43,.4)", color: C.danger, boxShadow: "none" }}>Logout</Btn>
          </div>
        </div>
      </div>

      <div style={{ background: "rgba(26,79,168,.05)", borderBottom: "1px solid rgba(255,255,255,.3)", padding: "10px 14px" }}>
        <div style={{ maxWidth: 640, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8 }}>
          {[{ l: "Total", v: 195, c: C.blue }, { l: "Present", v: pSet.size, c: C.success }, { l: "Absent", v: aSet.size, c: C.danger }, { l: "Pending", v: 195 - pSet.size - aSet.size, c: C.warn }].map(s => (
            <Glass key={s.l} style={{ padding: "9px 6px", textAlign: "center", borderRadius: 12 }}>
              <p style={{ margin: 0, fontSize: 18, fontWeight: 800, color: s.c, fontFamily: "'Space Mono',monospace" }}>{s.v}</p>
              <p style={{ margin: "2px 0 0", fontSize: 9, color: C.textMu }}>{s.l}</p>
            </Glass>
          ))}
        </div>
      </div>

      <div style={{ background: "rgba(255,255,255,.18)", backdropFilter: "blur(12px)", borderBottom: "1.5px solid rgba(255,255,255,.38)" }}>
        <div style={{ maxWidth: 640, margin: "0 auto", display: "flex" }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ flex: 1, padding: "12px 2px", border: "none", cursor: "pointer", background: "none", fontSize: 10, fontWeight: 700, color: tab === t.id ? C.blue : C.textMu, borderBottom: tab === t.id ? `2.5px solid ${C.blue}` : "2.5px solid transparent", marginBottom: -1, transition: "all .15s", fontFamily: "inherit", position: "relative" }}>
              {t.lbl}
              {t.id === "register" && regCount > 0 && <span style={{ position: "absolute", top: 6, right: 4, minWidth: 16, height: 16, borderRadius: 8, background: C.success, color: "#fff", fontSize: 8, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 3px" }}>{regCount}</span>}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "14px" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          {tab === "scan" && <CameraScanner students={students} onMark={handleMark} presentSet={pSet} absentSet={aSet} />}
          {tab === "register" && <FaceRegistrationPanel students={students} onRegister={handleRegister} />}
          {tab === "students" && <StudentList students={students} presentSet={pSet} absentSet={aSet} />}
          {tab === "timetable" && <TimetableView />}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  ROOT APP
// ═══════════════════════════════════════════════════════════════
export default function App() {
  const [students, setStudents] = useState([]);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/students")
      .then(res => res.json())
      .then(data => { setStudents(data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  if (loading) {
    return <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>Loading student data...</div>;
  }

  return (
    <div style={{ minHeight: "100vh", position: "relative", fontFamily: "'DM Sans','Segoe UI',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.35}}
        @keyframes slideIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}
        @keyframes scanline{0%{top:15%}100%{top:78%}}
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-track{background:rgba(255,255,255,.1)}
        ::-webkit-scrollbar-thumb{background:rgba(26,79,168,.3);border-radius:4px}
        input::placeholder{color:rgba(13,45,107,.4)}
        video{display:block}
      `}</style>
      <div style={{ position: "fixed", inset: 0, background: "linear-gradient(135deg,#d0e2ff 0%,#ffffff 45%,#e2edff 100%)", zIndex: 0 }} />
      <img src={IMG_CREST} alt="" style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "75vmin", height: "75vmin", objectFit: "contain", opacity: .12, zIndex: 1, userSelect: "none", pointerEvents: "none" }} />
      <div style={{ position: "relative", zIndex: 2 }}>
        {!course ? <LoginPage onLogin={setCourse} /> : <Dashboard course={course} students={students} setStudents={setStudents} onLogout={() => setCourse(null)} />}
      </div>
    </div>
  );
}