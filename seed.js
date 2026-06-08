// seed.js
import { sql } from '@vercel/postgres';
import 'dotenv/config';

// FULL 195-STUDENT ARRAY (copy from below)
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

function getInitials(fullName) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].substring(0,2).toUpperCase();
  const first = parts[0][0];
  const last = parts[parts.length-1][0];
  return (first + last).toUpperCase();
}

async function seed() {
  console.log('Connecting to Vercel Postgres...');
  
  // Create tables
  await sql`
    CREATE TABLE IF NOT EXISTS students (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      initials TEXT,
      avatarIdx INTEGER,
      faceRegistered INTEGER DEFAULT 0,
      faceImage TEXT,
      faceEmbedding TEXT
    )
  `;
  
  await sql`
    CREATE TABLE IF NOT EXISTS courses (
      code TEXT PRIMARY KEY,
      title TEXT,
      short TEXT,
      day TEXT,
      slot TEXT
    )
  `;
  
  await sql`
    CREATE TABLE IF NOT EXISTS attendance (
      id SERIAL PRIMARY KEY,
      studentId TEXT REFERENCES students(id),
      courseCode TEXT REFERENCES courses(code),
      date TEXT,
      status TEXT,
      timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  
  console.log('Tables created.');
  
  // Insert students
  let count = 0;
  for (const s of RAW_STUDENTS) {
    const initials = getInitials(s.name);
    const avatarIdx = Math.floor(Math.random() * 8);
    await sql`
      INSERT INTO students (id, name, initials, avatarIdx, faceRegistered, faceImage, faceEmbedding)
      VALUES (${s.id}, ${s.name}, ${initials}, ${avatarIdx}, 0, NULL, NULL)
      ON CONFLICT (id) DO NOTHING
    `;
    count++;
    if (count % 50 === 0) console.log(`Inserted ${count} students...`);
  }
  
  console.log(`✅ Seeded ${RAW_STUDENTS.length} students.`);
}

seed().catch(console.error);