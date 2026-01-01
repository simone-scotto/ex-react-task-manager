import { createPortal } from "react-dom";

export default function Modal({ title, content, show, onClose, onConfirm, confirmText }) {

    if (!show) return null;

    // createportal document.body per legarla al intero body 

    return createPortal(
        <div className="overlay">
            <div className="modal">
                <h3>{title}</h3>
                {content}
                <div className="actions">
                    <button onClick={onClose}>Annulla</button>
                    <button onClick={onConfirm}>{confirmText}</button>
                </div>
            </div>
        </div>,
        document.body
    )



}