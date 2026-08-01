import { useState } from "react";

function LetterCounter({ texto = "" }) {
    const cleanText = texto.toLowerCase().replace(/[^a-záéíóúñ\s]/g, "");

    const [showAll, setShowAll] = useState(false)

    const dictionaryLetters = {};

    cleanText.split("").forEach((letter) => {
        if (letter === " ") return;
        dictionaryLetters[letter] = (dictionaryLetters[letter] || 0) + 1;
    });

    const totalLetters = Object.values(dictionaryLetters).reduce((sum, count) => sum + count, 0);

    const entries = Object.entries(dictionaryLetters)
        .map(([letter, count]) => ({
            letter,
            count,
            percentage: totalLetters === 0 ? 0 : (count / totalLetters) * 100
        }))
        .sort((a, b) => b.count - a.count);

    const visibleEntries = showAll ? entries : entries.slice(0, 5);

    return (
        <section>
            <h2>Letter Density</h2>
            {entries.length > 5 && (
                <button onClick={() => setShowAll(!showAll)}>
                    {showAll ? "See less ▼" : "See all ►"}
                </button>
            )}
            {entries.length === 0 ? (
                <p>No letters to count.</p>
            ) : (
                <ul id="barCharts">
                    {visibleEntries.map(({ letter, count, percentage }) => (
                        <li className="letter" key={letter}>
                            <span className="letters">{letter.toUpperCase()}</span>
                            <div className="bar-track">
                                <div
                                    className="bar"
                                    style={{ width: `${percentage}%` }}
                                ></div>
                            </div>
                            <span className="value">{count} ({percentage.toFixed(1)}%)</span>
                        </li>
                    ))}
                </ul>
            )}
            
        </section>
    );
}

export default LetterCounter;
