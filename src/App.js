
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from "framer-motion";
import ajukey from './assets/ajukey.jpg';
import collection from './assets/collection.jpg';
import suheyb from './assets/suheyb.jpg';
import amiin from './assets/amiin.jpg'
import maslah from './assets/maslah.jpg'
import ramzaan from './assets/ramzaan.jpg'
import bilaal from './assets/bilaal.jpg'
import boorow from './assets/boorow.jpg'
import abdihakim from './assets/abdihakim.jpg'
import salim from './assets/agoon yare.jpg'
import zaki from './assets/akariye.jpg'
import abdale from './assets/abdale.jpg'
import together from "./assets/together.jpg";
import khalid from './assets/qalid.jpg'
import manow from './assets/manow.jpg'
import fahad from './assets/fahad.jpg'
import dadir from './assets/ddadir.jpg'
import muscab from './assets/muscab.jpg'
import palmer from './assets/abduweli.jpg'
import indhey from './assets/indhey.jpg'
import mudathir from './assets/mudathir.jpg'
import abdishakur from './assets/abdishakur.jpg'
import abdibasid from './assets/abdibasid.jpg'
import moha from './assets/moha.jpg'

// --------------------------- Sample Data ---------------------------
const playersData = [
  {
    id: 'p1',
    name: 'Maslah Hussein Ali',
    age: 13,
    jersey: 1,
    position: 'Goalkeeper',
    photo: maslah,
    stats: { appearances: 1, goals: 0, assists: 0 }
  },
  {
    id: 'p2',
    name: 'Zakariye Mohamed Adan(Zubuni)',
    age: 12,
    jersey: 31,
    photo: maslah,
    position: 'Goalkeeper',
    stats: { appearances: 1, goals: 0, assists: 0 }
  },
  {
    id: 'p3',
    name: 'Ramzan Abdullahi Ibrahim',
    age: 15,
    jersey:21,
    photo: ramzaan,
    position: 'Defender',
    stats: { appearances: 1, goals: 1, assists: 0 }
  },
  {
    id: 'p4',
    name: 'abdihakim MOhamed Hassan',
    age: 15,
    jersey: 47,
    photo: abdihakim,
    position: 'Defender',
    stats: { appearances: 32, goals: 2, assists: 1 }
  },
   {
    id: 'p5',
    name: 'Fahad Abdiwahab Osman(boorow)',
    age: 11,
    jersey: 3,
    photo: boorow,
    position: 'Defender',
    stats: { appearances: 1, goals: 1, assists: 0 }
  },
  {
    id: 'p6',
    name: 'Zakariye Ali Mohamed',
    age: 14,
    jersey: 5,
    photo: zaki,
    position: 'Defender',
    stats: { appearances: 3, goals: 2, assists: 1 }
  },
   {
    id: 'p7',
    name: 'Hassan Mohamed adan(Bilaal)',
    age: 14,
    jersey: 4,
    photo: bilaal,
    position: 'Defender',
    stats: { appearances: 32, goals: 2, assists: 1 }
  },
   {
    id: 'p8',
    name: 'Salim Nor Mohamed',
    age: 12,
    jersey: 12,
    photo: salim,
    position: 'Defender',
    stats: { appearances: 32, goals: 2, assists: 1 }
  },
   
  
  //Midfielders
   {
    id: 'p9',
    name: 'Abdullahi Liban Ahmed',
    age: 10,
    jersey: 18,
    photo: abdale,
    position: 'Midfielder',
    stats: { appearances: 3, goals: 2, assists: 1 }
  },
  {
    id: 'p10',
    name: 'Abdibasid Mohamed Ilmi(Boqolow)',
    age: 14,
    jersey: 8,
    photo: amiin,
    position: 'Midfielder',
    stats: { appearances: 32, goals: 2, assists: 1 }
  },
    {
    id: 'p11',
    name: 'Abdirahman Adam Hussien(Ajuukey)',
    age: 14,
    jersey: 11,
    photo: ajukey,
    position: 'Midfielder',
    stats: { appearances: 3, goals: 0, assists: 0 }
  },
    {
    id: 'p12',
    name: 'Qalid Mohamed Amiin',
    age: 14,
    jersey: 41,
    photo: khalid,
    position: 'Midfielder',
    stats: { appearances: 3, goals: 0, assists: 0 }
  },
   {
    id: 'p13',
    name: 'Abdullahi Abukar(Indhey)',
    age: 15,
    jersey: 29,
    photo: indhey,
    position: 'Midfielder',
    stats: { appearances: 3, goals: 0, assists: 0 }
  },
    {
    id: 'p8',
    name: 'abdishakur Mohamed Adan',
    age: 12,
    jersey: 6,
    photo: abdishakur,
    position: 'Midfielder',
    stats: { appearances: 32, goals: 2, assists: 1 }
  },
   {
    id: 'p8',
    name: 'Abdibasid SayidAli Mohamed',
    age: 12,
    jersey: 14,
    photo: abdibasid,
    position: 'Midfielder',
    stats: { appearances: 32, goals: 2, assists: 1 }
  },
    {
    id: 'p8',
    name: 'Mohamed Amin',
    age: 12,
    jersey: 42,
    photo: moha,
    position: 'Midfielder',
    stats: { appearances: 32, goals: 2, assists: 1 }
  },

  //forwards
    {
    id: 'p13',
    name: 'Muscab Hussein Yusuf',
    age: 14,
    jersey: 10,
    photo: muscab,
    position: 'Forward',
    stats: { appearances: 32, goals: 2, assists: 1 }
  },
    {
    id: 'p14',
    name: 'Mohamed Amin Yahye(Collection)',
    age: 14,
    jersey: 7,
    photo: collection,
    position: 'Forward',
    stats: { appearances: 3, goals: 2, assists: 1 }
  },
    {
    id: 'p15',
    name: 'Abdurahman Hussien Yusuf(Manow)',
    age: 14,
    jersey: 22,
    photo: manow,
    position: 'Forward',
    stats: { appearances: 3, goals: 2, assists: 1 }
  },
    {
    id: 'p16',
    name: 'Fahad Mohamed Ibrahim',
    age: 15,
    jersey: 9,
    photo: fahad,
    position: 'Forward',
    stats: { appearances: 3, goals: 2, assists: 1 }
  },
    {
    id: 'p17',
    name: 'Abduqadir Mohamed Abdiqadir',
    age: 10,
    jersey: 19,
    photo: dadir,
    position: 'Forward',
    stats: { appearances: 3, goals: 0, assists: 0 }
  },
    {
    id: 'p18',
    name: 'Abdiweli Muqtar Abdulle(Palmer)',
    age: 13,
    jersey: 17,
    photo: palmer,
    position: 'Forward',
    stats: { appearances: 32, goals: 2, assists: 1 }
  },
   {
    id: 'p12',
    name: 'Mudathir Salah Abdurahman',
    age: 14,
    jersey: 25,
    photo: mudathir,
    position: 'Forward',
    stats: { appearances: 3, goals: 0, assists: 0 }
  },



];

const coachesData = [
  { id: 'c1', name: 'Coach Siidow', age: 45, photo: ajukey },
  { id: 'c2', name: 'Coach Cadaawe', age: 39, photo: suheyb }
];


// --------------------------- UI Components ---------------------------
const Container = ({ children }) => (
  <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
    <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
  </div>
);

function Nav() {
  return (
    <nav className="py-6 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-teal-400 flex items-center justify-center text-white font-bold">FFC</div>
        <div>
          <div className="text-lg font-semibold">FAASHE</div>
          <div className="text-xs text-gray-500">football Club</div>
        </div>
      </Link>

      <div className="hidden md:flex items-center gap-6">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/players">Players</NavLink>
        <NavLink to="/coaches">Coaches</NavLink>
      </div>

      <div className="md:hidden">
        <MobileMenu />
      </div>
    </nav>
  );
}

function NavLink({ to, children }) {
  return (
    <Link to={to} className="text-sm font-medium text-gray-700 hover:text-gray-900">
      {children}
    </Link>
  );
}


function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative z-50">
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded bg-white shadow"
      >
        ☰
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute right-0 mt-2 w-48 bg-white rounded shadow p-3 flex flex-col gap-3 z-50"
          >
            <Link to="/" onClick={() => setOpen(false)} className="p-2 hover:bg-gray-100 rounded">Home</Link>
            <Link to="/about" onClick={() => setOpen(false)} className="p-2 hover:bg-gray-100 rounded">About</Link>
            <Link to="/players" onClick={() => setOpen(false)} className="p-2 hover:bg-gray-100 rounded">Players</Link>
            <Link to="/coaches" onClick={() => setOpen(false)} className="p-2 hover:bg-gray-100 rounded">Coaches</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


function Footer() {
  return (
    <footer className="mt-16 py-8 text-sm text-gray-600">
      <div className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>© {new Date().getFullYear()} FAASHE FC — All rights reserved</div>
        <div className="flex gap-4">
          <a href="#">Twitter</a>
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
        </div>
      </div>
    </footer>
  );
}

// --------------------------- Pages ---------------------------


// Halkan geli sawirrada assets-kaaga


// const images = [together, ajukey, suheyb, ramzaan, bilaal, zaki];

// function Home() {
//   return (
//     <div>
//       {/* Banner Section */}
//       <div className="rounded-xl overflow-hidden relative shadow-lg">
//         <img
//           src="./assets/together.jpg"
//           alt="team banner"
//           className="w-full h-56 object-cover brightness-90"
//         />
//         <div className="absolute inset-0 flex items-center justify-center">
//           <div className="text-center text-white px-4">
//             <h1 className="text-3xl md:text-5xl font-extrabold drop-shadow text-yellow-600">
//               WELCOME TO FAASHE FC
//             </h1>
//             <p className="mt-2 text-sm md:text-base text-blue-800 drop-shadow">
//               Together we play. Together we win.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Image Slider Section */}
//       <div className="mt-6 relative w-full overflow-hidden rounded-xl shadow-lg">
//         <div className="flex animate-slide">
//           {images.map((image, i) => (
//             <img
//               key={i}
//               src={image}
//               alt="gallery"
//               className="w-full h-64 object-cover mx-1 rounded-xl"
//             />
//           ))}
//         </div>
//       </div>

//       {/* Slider Animation */}
//       <style>{`
//         .animate-slide {
//           display: flex;
//           animation: slide 12s infinite linear;
//         }
//         @keyframes slide {
//           0% { transform: translateX(0%); }
//           33% { transform: translateX(-100%); }
//           66% { transform: translateX(-200%); }
//           100% { transform: translateX(0%); }
//         }
//       `}</style>
//     </div>
//   );
// }






// function Home() {
//   return (
//     <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">
//       <div className="rounded-xl overflow-hidden relative shadow-lg">
//         <img src={together} alt="team banner" className="w-full h-56 object-cover brightness-90" />
//         <div className="absolute inset-0 flex items-center justify-center">
//           <div className="text-center text-white px-4">
//             <h1 className="text-3xl md:text-5xl font-extrabold drop-shadow text-yellow-600">WELCOME TO FAASHE FC</h1>
//             <p className="mt-2 text-sm md:text-base drop-shadow/50 text-blue-800">Together we play. Together we win.</p>
//           </div>
//         </div>
//       </div>

//       <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
//         <InfoCard title="Our Mission" text="To build a community-focused club that nurtures local talent and plays attractive football." />
//         <InfoCard title="Youth Academy" text="A pathway for young players to develop skills, discipline, and a love for the game." />
//         <InfoCard title="Community" text="We run outreach programs, clinics, and events to bring people together." />
//       </div>
//     </motion.div>
//   );
// }

function Home() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">

      {/* --- Banner Image --- */}
      <div className="rounded-xl overflow-hidden relative shadow-lg">
        <img
          src={together}
          alt="team banner"
          className="w-full h-72 md:h-96 object-cover brightness-90"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-3xl md:text-5xl font-extrabold drop-shadow text-black">
              WELCOME TO FAASHE FC
            </h1>
            <p className="mt-2 text-sm md:text-base drop-shadow/50 text-black">
              Together we play. Together we win.
            </p>
          </div>
        </div>
      </div>

      {/* --- Smaller Cards --- */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <InfoCard
          title="Our Mission"
          text="To build a community-focused club that nurtures local talent and plays attractive football."
          small
        />
        <InfoCard
          title="Youth Academy"
          text="A pathway for young players to develop skills, discipline, and a love for the game."
          small
        />
        <InfoCard
          title="Community"
          text="We run outreach programs, clinics, and events to bring people together."
          small
        />
      </div>
    </motion.div>
  );
}


function InfoCard({ title, text }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm">
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{text}</p>
    </div>
  );
}

function About() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">
      <div className="bg-white rounded-xl p-6 shadow">
        <h2 className="text-2xl font-bold mb-3">About FAASHE FC</h2>
        <p className="text-gray-700 leading-relaxed">Faahse FC is a community-driven football club founded to provide opportunities for local talent. Our goals are to promote teamwork, sportsmanship, and excellence on and off the pitch. We believe football builds character and brings people together.</p>
      </div>
    </motion.div>
  );
}

function Players() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  // Groups list
  const groups = ["Goalkeeper", "Defender", "Midfielder", "Forward"];

  // Filter by search
  const filtered = playersData.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Players</h2>

        {/* Search Input */}
        <div className="w-full max-w-sm">
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search players by name..."
            className="w-full px-3 py-2 rounded-md border focus:ring focus:ring-blue-200"
          />
        </div>
      </div>

      {/* Loop groups */}
      {groups.map(group => {
        const groupPlayers = filtered.filter(p => p.position === group);

        if (groupPlayers.length === 0) return null;

        return (
          <div key={group} className="mt-10">
            <h3 className="text-xl font-bold mb-3 text-blue-600">{group}s</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {groupPlayers.map(player => (
                <motion.div
                  key={player.id}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-xl overflow-hidden shadow cursor-pointer"
                  onClick={() => navigate(`/players/${player.id}`)}
                >
                  <img src={player.photo} alt={player.name} className="w-full h-45 object-cover" />
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">{player.name}</div>
                        <div className="text-sm text-gray-500">{player.position} • Age {player.age}</div>
                      </div>
                      <div className="text-blue-600 font-bold text-lg">#{player.jersey}</div>
                    </div>

                    <div className="mt-3 flex gap-3 text-xs text-gray-600">
                      <div>⚽ {player.stats.goals} goals</div>
                      <div>🎯 {player.stats.assists} assists</div>
                      <div>🧾 {player.stats.appearances} apps</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );
      })}
    </motion.div>
  );
}


function PlayerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const player = playersData.find(p => p.id === id);
  if (!player) return <div className="mt-6">Player not found</div>;

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 bg-white rounded-xl p-6 shadow">
      <div className="flex flex-col md:flex-row gap-6">
        <img src={player.photo} alt={player.name} className="w-full md:w-73 h-73 object-cover rounded" />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">{player.name}</h2>
              <div className="text-sm text-gray-500">{player.position} • Age {player.age} • Jersey #{player.jersey}</div>
            </div>
            <button onClick={() => navigate(-1)} className="py-2 px-3 bg-gray-100 rounded">Back</button>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard label="Appearances" value={player.stats.appearances} />
            <StatCard label="Goals" value={player.stats.goals} />
            <StatCard label="Assists" value={player.stats.assists} />
          </div>

          <div className="mt-6 text-gray-700">
            <h3 className="font-semibold mb-2">About</h3>
            <p>Reliable, hardworking, and a key personality for the team. Known for technical ability and strong work rate.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="bg-gray-50 rounded p-4 text-center">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm text-gray-500">{label}</div>
    </div>
  );
}

function Coaches() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">
      <h2 className="text-2xl font-bold">Coaches</h2>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {coachesData.map(c => (
          <motion.div key={c.id} whileHover={{ translateY: -4 }} className="bg-white rounded-xl shadow p-4 flex flex-col items-center gap-3">
            <img src={c.photo} alt={c.name} className="w-28 h-28 rounded-full object-cover" />
            <div className="text-center">
              <div className="font-semibold">{c.name}</div>
              <div className="text-sm text-gray-500">Age {c.age}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// --------------------------- App Shell & Routes ---------------------------
export default function App() {
  return (
    <Router>
      <Container>
        <Nav />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/players" element={<Players />} />
            <Route path="/players/:id" element={<PlayerDetail />} />
            <Route path="/coaches" element={<Coaches />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </Container>
    </Router>
  );
}

function NotFound() {
  return (
    <div className="mt-6 p-6 bg-white rounded-xl text-center">
      <h3 className="text-xl font-bold">Page not found</h3>
      <p className="text-gray-500 mt-2">Try returning to the home page.</p>
      <Link to="/" className="inline-block mt-4 py-2 px-4 bg-blue-600 text-white rounded">Go home</Link>
    </div>
  );
}


