

import { useState, useRef } from "react";
import Modal from "./Modal";

export default function EditTaskModal({ show, onClose, task, onSave }) {


    const [editedTask, setEditedTask] = useState(task)
    const editFormRef = useRef()
    //Creiamo una ref con useRef() e associamola al form.

    // funzione per modificare la task che riceve come argomenti la key e l evento associato
    const updateEditedTask = (key, e) => {
        setEditedTask(prev => ({ ...prev, [key]: e.target.value }))
    }

    const handleEditFormSubmit = e => {
        e.preventDefault()
        onSave(editedTask)
    }

    return (
        <Modal
            title="Modifica Task"
            //nel content passo il form 
            content={
                <form className="form_update" ref={editFormRef} onSubmit={handleEditFormSubmit}>
                    <label >
                        Nome della Task:
                        <input className="wide"
                            type="text"
                            value={editedTask.title}
                            onChange={e => updateEditedTask("title", e)}
                        />
                    </label>
                    <label >
                        Descrizione della Task:
                        <textarea className="wide"
                            type="text"
                            value={editedTask.description}
                            onChange={e => updateEditedTask("description", e)}
                        />
                    </label>
                    <label >
                        Stato della Task:
                        <select className="wide"
                            value={editedTask.status}
                            onChange={e => updateEditedTask("status", e)}>
                            <option value="To do">To do</option>
                            <option value="Doing">Doing</option>
                            <option value="Done">Done</option>
                        </select>
                    </label>

                </form>
            }
            confirmText="Salva"
            //Questo ci permette di chiamare il metodo editFormRef.current.requestSubmit() quando l'utente clicca su "Salva" nella modale, simulando il comportamento di un normale submit.
            onConfirm={() => editFormRef.current.requestSubmit()}
            show={show}
            onClose={onClose}

        />
    )
}

/* Per attivare il submit del form, dobbiamo ottenere un riferimento diretto al form all'interno del componente. Creiamo una ref con useRef() e associamola al form.
Questo ci permette di chiamare il metodo editFormRef.current.requestSubmit() quando l'utente clicca su "Salva" nella modale, simulando il comportamento di un normale submit.
 */

