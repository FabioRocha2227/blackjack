import { useRef, useState } from "react";
import AccessibleDialog from "./AccessibleDialog.jsx";

const DEFAULT_CHIPS = 500;
const MIN_CHIPS = 50;
const CHIP_STEP = 50;
const MAX_NAME_LENGTH = 20;

export default function GameDialog({ onStart, onCancel }) {
    const [name, setName] = useState("");
    const [chips, setChips] = useState(String(DEFAULT_CHIPS));
    const titleRef = useRef(null);

    const trimmedName = name.trim();
    const chipsValue = Number(chips);
    const isNameValid = trimmedName.length > 0 && trimmedName.length <= MAX_NAME_LENGTH;
    const isChipsValid =
        Number.isInteger(chipsValue) && chipsValue >= MIN_CHIPS && chipsValue % CHIP_STEP === 0;
    const isValid = isNameValid && isChipsValid;

    function handleSubmit(e) {
        e.preventDefault();
        if (!isValid) return;
        onStart({name: trimmedName, chips: Math.floor(chipsValue)});
    }

    return(
        <AccessibleDialog
            labelledBy="new-game-title"
            className="popup-overlay--new-game"
            initialFocusRef={titleRef}
            onEscape={onCancel}
        >
            <div className = "popup">
                <h2 id="new-game-title" ref={titleRef} tabIndex={-1}>New Game</h2>

                <form onSubmit={handleSubmit} className = "new-game-form">
                    <label className="form-field">
                        <span>Player name</span>
                        <input
                        required
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        maxLength={MAX_NAME_LENGTH}
                        placeholder="Enter your name"
                        aria-describedby="player-name-hint"
                        />
                        <small id="player-name-hint">Required, up to {MAX_NAME_LENGTH} characters.</small>
                    </label>

                    <label className="form-field">
                        <span>Starting chips</span>
                        <input
                        required
                        type="number"
                        value={chips}
                        onChange={e => setChips(e.target.value)}
                        min={MIN_CHIPS}
                        step={CHIP_STEP}
                        inputMode = "numeric"
                        aria-describedby="starting-chips-hint"
                        />
                        <small id="starting-chips-hint">Minimum {MIN_CHIPS}, in increments of {CHIP_STEP}.</small>
                    </label>

                    <div className = "popup-actions">
                        <button type = "button" className = "secondary" onClick = {onCancel}>Cancel</button>
                        <button type = "submit" disabled = {!isValid}>Start Game</button>
                    </div>
                </form>
            </div>
        </AccessibleDialog>
    );

}
