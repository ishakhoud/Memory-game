import React, { useEffect, useState } from 'react'
import './MemoryGame.css'

// 🐾 Cute animal emojis for 8 pairs (16 cards total)
const cardSymbols = ["🐶", "🐱", "🐰", "🦊", "🐻", "🐼", "🐸", "🐨"];

export default function MemoryGame(){
    const [cards, setCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [matched, setMatched] = useState([]);
    const [moves, setMoves] = useState(0);

    useEffect(() => {
        const shuffled = [...cardSymbols, ...cardSymbols]
            .sort(() => Math.random() - 0.5)
            .map((symbol, index) => ({ id: index, symbol }));
        setCards(shuffled);
    }, []);

    const handleFlipped = (index) => {
        if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return;
        const newFlipped = [...flipped, index];
        setFlipped(newFlipped);
        if (newFlipped.length === 2) {
            setMoves(moves + 1);
            const [first, second] = newFlipped;
            if (cards[first].symbol === cards[second].symbol) {
                setMatched([...matched, first, second]);
                setFlipped([]);
            } else {
                setTimeout(() => setFlipped([]), 1000);
            }
        }
    };

    const resetGame = () => {
        const shuffled = [...cardSymbols, ...cardSymbols]
            .sort(() => Math.random() - 0.5)
            .map((symbol, index) => ({ id: index, symbol }));
        setCards(shuffled);
        setFlipped([]);
        setMatched([]);
        setMoves(0);
    };

    return (
        <div className="container py-4 text-center">
            {/* Header */}
            <div className="game-header mb-4 p-3 rounded shadow-sm d-flex justify-content-between align-items-center">
                <div className="stage">
                    <h4 className="mb-0 text-secondary">🐾 Memory Game</h4>
                </div>
                <div className="stars">
                    <span className="star">⭐</span>
                    <span className="star">⭐</span>
                    <span className="star">⭐</span>
                </div>
                <div className="scoreboard text-end">
                    <h6 className="mb-1">🎯 Moves: {moves}</h6>
                    <h6 className="mb-0">🏆 Score: {matched.length / 2}</h6>
                </div>
            </div>

            {/* Game Grid */}
            <div className="row row-cols-4 g-3">
                {cards.map((card, index) => (
                    <div className="col" key={card.id}>
                        <div
                            className={`flip-card ${matched.includes(index) || flipped.includes(index) ? "flipped" : ""}`}
                            onClick={() => handleFlipped(index)}
                        >
                            <div className="flip-card-inner shadow-sm">
                                {/* Front */}
                                <div className="flip-card-front card d-flex align-items-center justify-content-center">
                                    <span className="fs-3 fw-bold">?</span>
                                </div>
                                {/* Back */}
                                <div className="flip-card-back card d-flex align-items-center justify-content-center">
                                    <span className="fs-2 fw-bold">{card.symbol}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Reset Button */}
            <div className="mt-4">
                <button className="restart-btn" onClick={resetGame}>Restart Game</button>
            </div>
        </div>
    );
}
