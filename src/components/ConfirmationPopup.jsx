import { useRef } from "react";
import AccessibleDialog from "./AccessibleDialog.jsx";

export default function ConfirmationPopup({ show, message, onConfirm, onCancel }) {
    const titleRef = useRef(null);

    if (!show) return null;

    return (
        <AccessibleDialog
            labelledBy="confirmation-title"
            initialFocusRef={titleRef}
            onEscape={onCancel}
        >
            <div className="popup">
                <h2 id="confirmation-title" ref={titleRef} tabIndex={-1}>{message}</h2>
                <div className="popup-buttons">
                    <button onClick={onConfirm}>Yes</button>
                    <button onClick={onCancel}>No</button>
                </div>
            </div>
        </AccessibleDialog>
    );
}