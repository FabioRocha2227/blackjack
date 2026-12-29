import { useEffect, useRef, useState } from "react";
import AccessibleDialog from "./AccessibleDialog.jsx";

export default function ResultPopup({ show, message, onPlayAgain, onRepeatBet, returnFocusRef }) {
  const [minimized, setMinimized] = useState(false);
  const titleRef = useRef(null);

  // Whenever a new result comes in, make sure it shows in full (don't carry
  // a minimized state over from a previous round).
  useEffect(() => {
    if (show) setMinimized(false);
  }, [show]);

  if (!show) return null;

  if (minimized) {
    return (
      <button
        className="popup-restore"
        onClick={() => setMinimized(false)}
        aria-label="Show hand result"
      >
        View Result
      </button>
    );
  }

  return (
    <AccessibleDialog
      labelledBy="round-result-title"
      initialFocusRef={titleRef}
      returnFocusRef={returnFocusRef}
      onEscape={() => setMinimized(true)}
    >
      <div className="popup popup--result">
        <div className="popup-heading">
          <h2 id="round-result-title" ref={titleRef} tabIndex={-1}>{message}</h2>
          <button
            className="popup-minimize"
            onClick={() => setMinimized(true)}
            aria-label="Minimize to view your hand"
            title="Minimize to view your hand"
          >
            &minus;
          </button>
        </div>
        <div className="popup-buttons">
          <button onClick={onRepeatBet}>Repeat Bet</button>
          <button onClick={onPlayAgain}>New bet</button>
        </div>
      </div>
    </AccessibleDialog>
  );
}
