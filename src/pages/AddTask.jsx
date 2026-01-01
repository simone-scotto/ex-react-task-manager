import { useMemo, useRef, useState, useContext } from "react"
import { GlobalContext } from "../context/GlobalContext";


const symbols = "!@#$%^&*()-_=+[]{}|;:',.<>?/`~";

export default function AddTask() {

    const { addTask } = useContext(GlobalContext)

    // input controllato
    const [taskName, setTaskName] = useState("")
    // input non controllato
    const descriprionRef = useRef()
    const stateRef = useRef()



    const handleSubmit = async e => {
        e.preventDefault()



        if (taskNameNotValid(taskName)) {
            alert("Correggere il form")
            return;
        }
        const newTask = {
            title: taskName.trim(),
            description: descriprionRef.current.value,
            status: stateRef.current.value,
        }
        try {
            await addTask(newTask);
            alert("task creata");
            setTaskName("")
            descriprionRef.current.value = ""
            stateRef.current.value = ""
        } catch (error) {
            alert(error.message)
        }
    }


    // validazione nome task
    const taskNameNotValid = (taskName) => {
        if (!taskName.trim())
            return "Il nome non può essere vuoto"
        const containSymbols = [...taskName].some(carattere =>
            symbols.includes(carattere));
        if (containSymbols)
            return "Solo caratteri alfanumerici"
        return ""
    }


    return (
        <div className="add_task">
            <h1>aggiungi Task</h1>
            <form onSubmit={handleSubmit}>
                <label>
                    <p>Nome della Task</p>
                    <input type="text"
                        value={taskName}
                        onChange={(e) => setTaskName(e.target.value)}
                    />
                    {taskNameNotValid && (
                        <p style={{ color: "red" }}>{taskNameNotValid}</p>
                    )}
                </label>
                <label>
                    <p>Descrizione</p>
                    <textarea
                        ref={descriprionRef}

                    />
                </label>
                <label>
                    <p>Stato</p>
                    <select ref={stateRef}>
                        <option value="To do">To Do</option>
                        <option value="Doing">Doing</option>
                        <option value="Done">Done</option>
                    </select>
                </label>
                <button type='submit'>Aggiungi Task</button>
            </form>
        </div>
    )

}