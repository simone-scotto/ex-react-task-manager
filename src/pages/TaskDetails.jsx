import { useParams, useNavigate } from "react-router-dom";
import { GlobalContext } from "../context/GlobalContext";
import { useContext, useState } from "react";
import Modal from "../components/Modal";
import EditTaskModal from "../components/EditTaskModal";

export default function TaskDetails() {

    // estraggo l id con useParams
    const { id } = useParams()
    const { tasks, removeTask, updateTask } = useContext(GlobalContext)
    const navigate = useNavigate()
    //navigate mi permette di tornare alla lista delle task una volta eliminata una task



    const task = tasks.find(t => t.id === parseInt(id))

    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)





    if (!task) {
        return (
            <h2>Task non trovata</h2>
        )

    }


    const handleDelete = async () => {
        try {
            await removeTask(task.id)
            alert("Task eliminata con successo")
            navigate("/")
        } catch (error) {
            console.error(error);
            alert(error.message)
        }
    }

    const handleUpdateTask = async updatedTask => {
        try {
            await updateTask(updatedTask)
            alert("Task Modificata con successo")
            setShowEditModal(false)

        } catch (error) {
            console.error(error);
            alert(error.message)

        }
    }

    return (
        <>
            <div className="task_details">
                <h2>Dettaglio Task</h2>
                <p><strong>Nome</strong>: {task.title}</p>
                <p><strong>Descrizione</strong>: {task.description}</p>
                <p ><strong>Stato</strong>: {task.status}</p>
                <p><strong>Data Creazione</strong>: {new Date(task.createdAt).toLocaleDateString()}</p>
                <button onClick={() => setShowDeleteModal(true)}>Elimina Task</button>
                <button onClick={() => setShowEditModal(true)}>Modificata Task</button>

            </div>

            {/* MODALE ELIMINAZIONE */}

            <Modal
                title="Conferma eliminazione"
                content="Sei sicuro di voler eliminare la task?"
                show={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={handleDelete}
                confirmText="Elimina Task"
            />


            {/* MODALE MODIFICA */}

            <EditTaskModal
                task={task}
                show={showEditModal}
                onClose={() => setShowEditModal(false)}
                onSave={handleUpdateTask}


            />

        </>
    )
}




/* Creare TaskDetail.jsx per mostrare:
Nome(title)
Descrizione(description)
Stato(status)
Data di creazione(createdAt)
Un bottone "Elimina Task", che per ora stampa solo "Elimino task" in console. */