import { canDouble } from "../utils/doubleRules.js";
import { canSplitHand } from "../utils/splitRules.js";
import { memo } from "react";

const ACTION_ICONS = {
  hit: (
    <>
      <rect x="5" y="2.5" width="14" height="19" rx="2" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  stand: (
    <>
      <path d="M7 4v16M17 4v16" />
      <path d="M4 7h3M17 17h3" />
    </>
  ),
  surrender: (
    <>
      <path d="M5 21V4" />
      <path d="M6 5h13l-4 4 4 4H6" />
    </>
  ),
  double: (
    <>
      <rect x="8" y="5" width="12" height="16" rx="2" />
      <path d="M5 17V3h11" />
    </>
  ),
  split: (
    <>
      <rect x="3" y="3" width="8" height="14" rx="1.5" />
      <rect x="13" y="7" width="8" height="14" rx="1.5" />
    </>
  ),
};

function ActionButton({ action, children, onClick, primary = false, ariaLabel }) {
  return (
    <button
      type="button"
      className={`control-button control-button--${action}${primary ? " control-button--primary" : ""}`}
      onClick={() => onClick()}
      aria-label={ariaLabel}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {ACTION_ICONS[action]}
      </svg>
      <span>{children}</span>
    </button>
  );
}

function Controls({
  splitActive,
  player,
  playerHands,
  activeHandIndex,
  chips,
  bet,
  handBets,
  onHit,
  onStand,
  onDouble,
  onSplit,
  onHitSplit,
  onStandSplit,
  onDoubleSplit,
  onSurrender,
}) {
  const currentHand = splitActive
    ? playerHands?.[activeHandIndex] ?? []
    : player;
  const currentBet = splitActive
    ? handBets?.[activeHandIndex] ?? bet
    : bet;

  return (
    <div className="controls-wrapper">
      <div className="controls">
        {!splitActive ? (
          <>
            <ActionButton action="hit" onClick={onHit} primary>Hit</ActionButton>

            <ActionButton action="stand" onClick={onStand}>Stand</ActionButton>

            {/* Surrender available as initial action on two-card hands */}
            {player.length === 2 && (
              <ActionButton action="surrender" onClick={onSurrender}>Surrender</ActionButton>
            )}

            {canDouble(currentHand) && chips >= currentBet && (
              <ActionButton action="double" onClick={onDouble}>Double</ActionButton>
            )}

            {canSplitHand(currentHand) && chips >= currentBet && (
              <ActionButton action="split" onClick={onSplit}>Split</ActionButton>
            )}
          </>
        ) : (
          <>
            <ActionButton
              action="hit"
              onClick={() => onHitSplit(activeHandIndex)}
              primary
              ariaLabel={`Hit hand ${activeHandIndex + 1}`}
            >
              Hit
            </ActionButton>

            <ActionButton
              action="stand"
              onClick={() => onStandSplit(activeHandIndex)}
              ariaLabel={`Stand on hand ${activeHandIndex + 1}`}
            >
              Stand
            </ActionButton>

            {canDouble(currentHand) && chips >= currentBet && (
              <ActionButton
                action="double"
                onClick={() => onDoubleSplit(activeHandIndex)}
                ariaLabel={`Double hand ${activeHandIndex + 1}`}
              >
                Double
              </ActionButton>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default memo(Controls);
