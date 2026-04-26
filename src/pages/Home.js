import { useState, useEffect } from "react";
import { words } from "../data/words";
import {
  getStats,
  saveStats,
  getUserHints,
  saveUserHints
} from "../utils/storage";
import { getSeenWords, saveSeenWords } from "../utils/storage";


export default function Home() {
  const [currentWord, setCurrentWord] = useState(null);
  const [hintStack, setHintStack] = useState([]);
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState([]);
  const [guess, setGuess] = useState("");
  const [showPost, setShowPost] = useState(false);
  const [betterHint, setBetterHint] = useState("");

  useEffect(() => {
    startGame();
  }, []);

  function startGame() {
    const w = words[Math.floor(Math.random() * words.length)];
    const sorted = [...w.hints].sort((a, b) => a.weight - b.weight);
    const seen = getSeenWords();

    if (!seen.includes(w.word)) {
    saveSeenWords([...seen, w.word]);
    }
    setCurrentWord(w);
    setHintStack(sorted);
    setIndex(0);
    setShown([sorted[0]]);
    setShowPost(false);
    setGuess("");
  }

  function nextHint() {
    if (index < hintStack.length - 1) {
      const updated = [...hintStack];
      updated[index].weight -= 0.1;

      const newIndex = index + 1;
      setHintStack(updated);
      setIndex(newIndex);
      setShown([...shown, updated[newIndex]]);
    }
  }

  function submitGuess() {
    const stats = getStats();

    if (guess.toLowerCase() === currentWord.word) {
      stats.correctGuesses++;
      alert("Correct 🎉");

      const updated = hintStack.map(h =>
        shown.includes(h) ? { ...h, weight: h.weight + 0.15 } : h
      );
      setHintStack(updated);
    } else {
      alert("Wrong!");

      const updated = hintStack.map(h =>
        shown.includes(h) ? { ...h, weight: h.weight - 0.05 } : h
      );
      setHintStack(updated);
    }

    saveStats(stats);
    setShowPost(true);
  }

//   function submitHint() {
//     if (!betterHint.trim()) return;

//     const hints = getUserHints();
//     hints.push({
//       word: currentWord.word,
//       text: betterHint,
//       success: 0,
//       attempts: 0
//     });

//     saveUserHints(hints);
//     startGame();
//   }
  function submitHint() {
  if (!betterHint.trim()) return;

  // Save to user hints
  const hints = getUserHints();

  const newHint = {
    word: currentWord.word,
    text: betterHint,
    success: 0,
    attempts: 0
  };

  hints.push(newHint);
  saveUserHints(hints);

  // ALSO add to current word's hint pool
  const randomWeight = Math.random(); // 0 → 1

  currentWord.hints.push({
    text: betterHint,
    weight: randomWeight
  });

  setBetterHint("");
  alert("Hint added 🔥");
}

  if (!currentWord) return null;

  return (
    <div className="card">
      <div className="hint">{shown[shown.length - 1].text}</div>

      <button onClick={nextHint}>Shuffle Hint</button>

      <input
        value={guess}
        onChange={e => setGuess(e.target.value)}
        placeholder="Guess..."
      />

      <button className="secondary" onClick={submitGuess}>
        Submit Guess
      </button>

      {showPost && (
  <>
    <input
      placeholder="Give a better hint..."
      value={betterHint}
      onChange={e => setBetterHint(e.target.value)}
    />

    <button onClick={submitHint}>
      Submit Hint
    </button>

    <button
      className="secondary"
      onClick={startGame}
    >
      Next Word →
    </button>
  </>
)}
    </div>
  );
}