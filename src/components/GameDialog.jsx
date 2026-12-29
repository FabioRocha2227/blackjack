import { useRef, useState } from "react";
import AccessibleDialog from "./AccessibleDialog.jsx";
import {
    isValidStartingChips,
    MAX_STARTING_CHIPS,
    MIN_STARTING_CHIPS,
    STARTING_CHIP_STEP,
} from "../utils/chipRules.js";

const DEFAULT_CHIPS = 500;
const MAX_NAME_LENGTH = 20;

export default function GameDialog({ onStart, onCancel }) {
    const [name, setName] = useState("");
    const [chips, setChips] = useState(String(DEFAULT_CHIPS));
    const titleRef = useRef(null);

    const trimmedName = name.trim();
    const chipsValue = Number(chips);
    const isNameValid = trimmedName.length > 0 && trimmedName.length <= MAX_NAME_LENGTH;
    const isChipsValid = isValidStartingChips(chipsValue);
    const isValid = isNameValid && isChipsValid;

    function handleSubmit(e) {
        e.preventDefault();
        if (!isValid) return;
        onStart({name: trimmedName, chips: chipsValue});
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
                            dir="auto"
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
                            min={MIN_STARTING_CHIPS}
                            max={MAX_STARTING_CHIPS}
                            step={STARTING_CHIP_STEP}
                            inputMode="numeric"
                            aria-describedby="starting-chips-hint"
                        />
                        <small id="starting-chips-hint">
                            {MIN_STARTING_CHIPS}–{MAX_STARTING_CHIPS.toLocaleString("en-US")} chips, in increments of {STARTING_CHIP_STEP}.
                        </small>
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
