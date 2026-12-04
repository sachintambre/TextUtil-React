import React, { memo, useMemo } from "react";
import {
  FaFileWord,
  FaFont,
  FaTextWidth,
  FaAlignLeft,
  FaParagraph,
  FaClock,
} from "react-icons/fa";

import { getTextStatistics } from "../Utils/textHelpers";

const TextStats = memo(function TextStats({ text }) {
  const stats = useMemo(() => getTextStatistics(text), [text]);

  const statistics = [
    {
      label: "Words",
      value: stats.words,
      icon: FaFileWord,
      color: "stat-indigo",
    },
    {
      label: "Characters",
      value: stats.characters,
      icon: FaFont,
      color: "stat-cyan",
    },
    {
      label: "Without Spaces",
      value: stats.charactersWithoutSpaces,
      icon: FaTextWidth,
      color: "stat-green",
    },
    {
      label: "Sentences",
      value: stats.sentences,
      icon: FaAlignLeft,
      color: "stat-orange",
    },
    {
      label: "Paragraphs",
      value: stats.paragraphs,
      icon: FaParagraph,
      color: "stat-purple",
    },
    {
      label: "Reading Time",
      value: `${stats.readingTime} min`,
      icon: FaClock,
      color: "stat-pink",
    },
  ];

  return (
    <section className="statistics-section" aria-labelledby="stats-heading">
      <div className="section-title">
        <div>
          <h4 id="stats-heading">Text Summary</h4>
          <p>Your text statistics at a glance</p>
        </div>
      </div>
      <div className="statistics-grid">
        {statistics.map(({ label, value, icon: Icon, color }) => (
          <div className="stat-card" key={label}>
            <div className={`stat-icon ${color}`} aria-hidden="true">
              <Icon />
            </div>
            <div className="stat-info">
              <span>{label}</span>
              <h3>{value.toLocaleString()}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});

export default TextStats;
