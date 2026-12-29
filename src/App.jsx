import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Journal from "./pages/Journal";

const starterEntries = [
  {
    id: 1,
    date: "Yesterday · 8:42 PM",
    mood: "Good",
    emoji: "🙂",
    text: "A slow morning turned into a lovely day. I made time for a walk and called someone I miss.",
  },
  {
    id: 2,
    date: "Monday · 9:15 PM",
    mood: "Okay",
    emoji: "😐",
    text: "Taking things one step at a time. Proud that I showed up for myself today.",
  },
];

export default function App() {
  const [entries, setEntries] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("moodify-entries");
      setEntries(stored ? JSON.parse(stored) : starterEntries);
    } catch {
      setEntries(starterEntries);
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (loaded)
      localStorage.setItem("moodify-entries", JSON.stringify(entries));
  }, [entries, loaded]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#f7f8f4] text-[#252a25]">
        <Navbar />
        <main className="mx-auto min-h-screen max-w-[100%] px-5 pb-24 pt-7 sm:px-8 lg:ml-[238px] lg:px-12 lg:pb-12 lg:pt-10">
          <Routes>
            <Route
              path="/"
              element={<Home entries={entries} setEntries={setEntries} />}
            />
            <Route
              path="/journal"
              element={<Journal entries={entries} setEntries={setEntries} />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
