import React, { useMemo } from "react";
import {
  FaBookOpen,
  FaClock,
  FaMicrophone,
  FaSpellCheck,
  FaChartBar,
  FaTrophy,
} from "react-icons/fa";

function AdvancedTextStats({ text = "" }) {
  const stats = useMemo(() => {
    const words = text.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || [];

    const sentences =
      text
        .match(/[^.!?]+[.!?]+|[^.!?]+$/gu)
        ?.filter((sentence) => sentence.trim()) || [];

    const frequency = {};

    words.forEach((word) => {
      const normalized = word.toLowerCase();
      frequency[normalized] = (frequency[normalized] || 0) + 1;
    });

    const uniqueWords = Object.keys(frequency);

    const sortedWords = [...uniqueWords].sort((a, b) => b.length - a.length);

    const repeatedWords = Object.values(frequency).filter(
      (count) => count > 1,
    ).length;

    const averageWordLength = words.length
      ? (
          words.reduce((total, word) => total + word.length, 0) / words.length
        ).toFixed(2)
      : "0.00";

    const averageSentenceLength = sentences.length
      ? (words.length / sentences.length).toFixed(1)
      : "0";

    const vocabularyDiversity = words.length
      ? ((uniqueWords.length / words.length) * 100).toFixed(1)
      : "0";

    const mostUsedWords = Object.entries(frequency)
      .filter(([word]) => word.length > 2)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return {
      totalWords: words.length,
      uniqueWords: uniqueWords.length,
      repeatedWords,
      averageWordLength,
      longestWord: sortedWords[0] || "—",
      shortestWord: words.length
        ? [...words].sort((a, b) => a.length - b.length)[0]
        : "—",
      averageSentenceLength,
      vocabularyDiversity,
      readingTime: words.length / 200,
      speakingTime: words.length / 130,
      mostUsedWords,
    };
  }, [text]);

  const cards = [
    {
      title: "Unique Words",
      value: stats.uniqueWords,
      icon: <FaSpellCheck />,
    },
    {
      title: "Repeated Words",
      value: stats.repeatedWords,
      icon: <FaChartBar />,
    },
    {
      title: "Average Word Length",
      value: stats.averageWordLength,
      icon: <FaBookOpen />,
    },
    {
      title: "Average Sentence Length",
      value: stats.averageSentenceLength,
      icon: <FaBookOpen />,
    },
    {
      title: "Reading Time",
      value: `${stats.readingTime.toFixed(2)} min`,
      icon: <FaClock />,
    },
    {
      title: "Speaking Time",
      value: `${stats.speakingTime.toFixed(2)} min`,
      icon: <FaMicrophone />,
    },
    {
      title: "Vocabulary Diversity",
      value: `${stats.vocabularyDiversity}%`,
      icon: <FaChartBar />,
    },
  ];

  return (
    <section className="advanced-stats-section">
      <div className="section-title">
        <div>
          <h4>Advanced Text Analysis</h4>
          <p>Detailed insights into your writing</p>
        </div>
      </div>

      <div className="advanced-stats-grid">
        {cards.map((card) => (
          <div className="advanced-stat-card" key={card.title}>
            <span className="advanced-stat-icon">{card.icon}</span>

            <div>
              <p>{card.title}</p>
              <h3>{card.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="word-insights-grid">
        <div className="word-insight-card">
          <h5>
            <FaTrophy /> Longest Word
          </h5>
          <p>{stats.longestWord}</p>
        </div>

        <div className="word-insight-card">
          <h5>Shortest Word</h5>
          <p>{stats.shortestWord}</p>
        </div>
      </div>

      <div className="frequent-words-card">
        <h5>Most Frequently Used Words</h5>

        {stats.mostUsedWords.length ? (
          <div className="frequent-words-list">
            {stats.mostUsedWords.map(([word, count]) => (
              <div className="frequent-word" key={word}>
                <span>{word}</span>
                <strong>{count}</strong>
              </div>
            ))}
          </div>
        ) : (
          <p>Enter more text to discover frequently used words.</p>
        )}
      </div>
    </section>
  );
}

export default AdvancedTextStats;
