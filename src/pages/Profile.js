import { useState } from "react";
import { words } from "../data/words";
import WordCard from "../components/WordCard";
import {
  getGameWords,
  getSeenWords,
  getUserHints
} from "../utils/storage";

const topHints = (hints) =>
  [...hints].sort((a, b) => b.weight - a.weight).slice(0, 3);

const groupHintsByWord = (hints) =>
  hints.reduce((groups, hint) => {
    return {
      ...groups,
      [hint.word]: [...(groups[hint.word] || []), hint]
    };
  }, {});

export default function Profile() {
  const [tab, setTab] = useState("guesses");
  const gameWords = getGameWords(words);
  const seenWords = getSeenWords();
  const userHints = getUserHints();
  const hintsByWord = groupHintsByWord(userHints);

  const seenWordCards = seenWords
    .map(word => gameWords.find(wordItem => wordItem.word === word))
    .filter(Boolean);

  const contributedWords = Object.keys(hintsByWord);

  return (
    <div className="card">
      <div className="tabs">
        <div
          className={tab === "guesses" ? "tab active" : "tab"}
          onClick={() => setTab("guesses")}
        >
          Guesses
        </div>

        <div
          className={tab === "hints" ? "tab active" : "tab"}
          onClick={() => setTab("hints")}
        >
          Hints
        </div>
      </div>

      <div className="profile-list">
        {tab === "guesses" &&
          seenWordCards.map(wordItem => (
            <WordCard
              key={wordItem.word}
              word={wordItem.word}
              hints={topHints(wordItem.hints)}
              preview="Top hints"
            />
          ))}

        {tab === "guesses" && seenWordCards.length === 0 && (
          <div className="empty-state">No words seen yet.</div>
        )}

        {tab === "hints" &&
          contributedWords.map(word => (
            <WordCard
              key={word}
              word={word}
              hints={hintsByWord[word]}
              preview={`${hintsByWord[word].length} contribution${
                hintsByWord[word].length === 1 ? "" : "s"
              }`}
            />
          ))}

        {tab === "hints" && contributedWords.length === 0 && (
          <div className="empty-state">No hints submitted yet.</div>
        )}
      </div>
    </div>
  );
}
