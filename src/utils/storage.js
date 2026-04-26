export const getStats = () =>
  JSON.parse(localStorage.getItem("stats")) || { correctGuesses: 0 };

export const saveStats = (stats) =>
  localStorage.setItem("stats", JSON.stringify(stats));

export const getUserHints = () =>
  JSON.parse(localStorage.getItem("userHints")) || [];

export const saveUserHints = (hints) =>
  localStorage.setItem("userHints", JSON.stringify(hints));

export const getSeenWords = () =>
  JSON.parse(localStorage.getItem("seenWords")) || [];

export const saveSeenWords = (words) =>
  localStorage.setItem("seenWords", JSON.stringify(words));


