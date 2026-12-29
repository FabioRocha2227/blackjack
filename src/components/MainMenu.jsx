export default function MainMenu({ onPlay, onLeaderboard, onQuit, playButtonRef }) {
    return (
        <div className = "menu-screen">
            <header className = "table-header">
                <h1 className = "game-title">Blackjack</h1>
                <p className = "game-subtitle">One table. One decision at a time.</p>
            </header>

            <nav className = "menu-buttons">
                <button ref={playButtonRef} type = "button" onClick = {onPlay}>Play</button>
                <button type = "button" className = "secondary" onClick = {onLeaderboard}>Leaderboard</button>
                <button type = "button" className = "secondary menu-danger" onClick = {onQuit}>Quit</button>
            </nav>

        </div>

    );
}