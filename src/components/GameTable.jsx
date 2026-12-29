import { useBlackjack } from "../hooks/useBlackjack.js";
import DealerArea from "./DealerArea.jsx";
import PlayerArea from "./PlayerArea.jsx";
import Controls from "./Controls.jsx";
import ResultPopup from "./ResultPopup.jsx";
import ConfirmationPopup from "./ConfirmationPopup.jsx";
import BettingPanel from "./BettingPanel.jsx";
import StrategySidebar from "./StrategySidebar.jsx";
import ChipStack from "./ChipsStack.jsx";
import { saveLeaderboardEntry } from "../utils/leaderboard.js";
import { handValue } from "../utils/deck.js";
import { useEffect, useRef, useState } from "react";



export default function GameTable({ profile, onExit, titleRef }) {
  const game = useBlackjack(profile?.chips ?? 0);
  const [showStrategy, setShowStrategy] = useState(false);
  const [showMyPopup, setShowMyPopup] = useState(false);

  function handleOpenPopup() {
  setShowMyPopup(true);
}

function handleClosePopup() {
  setShowMyPopup(false);
}


  const savedRef = useRef(false);
  const isGameOver = game.chips <= 0 && !game.gameStarted && !game.showPopup;
  const activePlayerHand = game.splitActive
    ? game.playerHands[game.activeHandIndex] ?? []
    : game.player;
  const latestPlayerCard = activePlayerHand[activePlayerHand.length - 1];
  const handAnnouncement =
    game.awaitingPlayerInput && latestPlayerCard
      ? `${game.splitActive ? `Hand ${game.activeHandIndex + 1}` : profile?.name ?? "Your hand"}: ${latestPlayerCard.rank} of ${latestPlayerCard.suit}. Total ${handValue(activePlayerHand)}.`
      : "";
  const gameAnnouncement = game.showPopup
    ? ""
    : game.splitActive && game.message
      ? `${game.message} ${handAnnouncement}`
      : handAnnouncement;

  //auto save when player runs oout of chips

  useEffect(() => {
    if (isGameOver && !savedRef.current) {
      savedRef.current = true;
      const startingChips = profile?.chips ?? 0;
      const durationMs = profile?.startedAt ? Date.now() - profile.startedAt : 0;

      saveLeaderboardEntry({
        name: profile?.name ?? "Player",
        startingChips,
        finalChips: game.chips,
        netProfitLoss: game.chips - startingChips,
        durationMs,
        endedAt: new Date().toISOString(),
        reason: "out_of_chips",
      });
    }
  }, [isGameOver, game.chips, profile?.chips, profile?.name, profile?.startedAt]);

  function handleExit() {
    if (!savedRef.current) {
      savedRef.current = true;
      const startingChips = profile?.chips ?? 0;
      const durationMs = profile?.startedAt ? Date.now() - profile.startedAt : 0;

      saveLeaderboardEntry({
        name: profile?.name ?? "Player",
        startingChips,
        finalChips: game.chips,
        netProfitLoss: game.chips - startingChips,
        durationMs,
        endedAt: new Date().toISOString(),
        reason: "exited",
      });
    }
    onExit();
  }
  return (
    <div className="table-container">
      <div className="header-controls">
          <button className="menu-button" onClick={handleOpenPopup} aria-label="Back to menu">
            <span className="header-button-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </span>
            <span className="header-button-text">Menu</span>
          </button>
          <ConfirmationPopup
            show={showMyPopup}
            message="Are you sure you want to exit the game?"
            onConfirm={() => {
              handleClosePopup();
              handleExit();
            }}
            onCancel={handleClosePopup}
          />
          {game.gameStarted && (
            <button
              className="strategy-header-toggle"
              onClick={() => setShowStrategy((s) => !s)}
              aria-label={showStrategy ? "Hide strategy" : "Show strategy"}
              aria-pressed={showStrategy}
            >
              <span className="header-button-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v14H4zM8 9h8M8 13h5" />
                </svg>
              </span>
              <span className="header-button-text">
                {showStrategy ? "Hide Strategy ▲" : "Show Strategy ▼"}
              </span>
            </button>
          )}
      </div>  
      <header className="table-header table-header--game">
          <h1 ref={titleRef} tabIndex={-1} className="game-title">♠ Blackjack</h1>
          <p className="table-rule">Dealer hits on 16</p>

          {profile && (
            <p className="game-subtitle game-subtitle--chips">
              <bdi>{profile.name}</bdi> · {game.chips} chips
              <ChipStack amount={game.chips} size="xs" />
            </p>
          )}
      </header>

      <p className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">
        {gameAnnouncement}
      </p>

      <div className="table-hands">
        <DealerArea dealer={game.dealer} dealerRevealed={game.dealerRevealed} />

        <PlayerArea
          player={game.player}
          playerHands={game.playerHands}
          splitActive={game.splitActive}
          activeHandIndex={game.activeHandIndex}
          chips={game.chips}
          lastBet={game.bet}
          handBets={game.handBets}
          doubled={game.doubled}       
          handDoubled={game.handDoubled}
          playerName={profile?.name}
        />
      </div>
      
      {isGameOver ? (
        <div className="betting-panel">
          <p className="chips-readout">Game over — you're out of chips.</p>
          <p className="game-subtitle">
            Saved to the leaderboard. Head back to the menu to start a new game.
          </p>
          <button onClick={handleExit}>Return to Menu</button>
        </div>
      ) : !game.gameStarted && !game.showPopup ? (
        <BettingPanel chips={game.chips} lastBet={game.bet} onDeal={game.placeBet} />
      ) : null}

      <div className="controls-shell">
        {game.gameStarted && !game.showPopup && game.awaitingPlayerInput && (
          <Controls
            splitActive={game.splitActive}
            player={game.player}
            playerHands={game.playerHands}
            activeHandIndex={game.activeHandIndex}
            chips={game.chips}
            bet={game.bet}
            handBets={game.handBets}
            dealerUpCard={game.dealer?.[0]}
            onHit={game.playerHit}
            onStand={game.playerStand}
            onDouble={game.playerDouble}
            onSplit={game.playerSplit}
            onSurrender={game.playerSurrender}
            onHitSplit={game.playerHitSplit}
            onStandSplit={game.playerStandSplit}
            onDoubleSplit={game.playerDoubleSplit}
          />
        )}

        <StrategySidebar
          show={showStrategy}
          player={game.player}
          playerHands={game.playerHands}
          splitActive={game.splitActive}
          activeHandIndex={game.activeHandIndex}
          dealerUpCard={game.dealer?.[0]}
          onClose={() => setShowStrategy(false)}
      />
      </div>

      <ResultPopup
        show={game.showPopup}
        message={game.message}
        onPlayAgain={game.playAgain}
        onRepeatBet={game.repeatBet}
        returnFocusRef={titleRef}
      />
    </div>
  );
}
