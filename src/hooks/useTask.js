import { useEffect, useState } from "react";

const { VITE_API_URL } = import.meta.env

export default function useTasks () {

    //Creare un hook useTasks() che recupera i task iniziali con una richiesta GET a /tasks e li memorizza in uno stato locale (useState).
    const [tasks, setTasks] = useState([])
    useEffect(() => {
            fetch(`${VITE_API_URL}/tasks`)
                .then(res => res.json())
                .then(data => setTasks(data))
                .catch(error => console.error(error))
        }, [])

        //Definire le funzioni addTask, removeTask, updateTask all'interno di useTasks(), lasciandole vuote per ora.

        const addTask = async newTask => {
            const response = await fetch(`${VITE_API_URL}/tasks`, {
                method: "POST",
                headers: {
                "Content-Type": "application/json"
                },
                body: JSON.stringify(newTask)
            })
            const data = await response.json();
            if (!data.success) {
                throw new Error(data.message);
                }
           
            setTasks(prev => [...prev, data.task]);          
            
           
            


        }
        const removeTask = async taskId  => {
            const response = await fetch(`${VITE_API_URL}/tasks/${taskId}`, {
                method: "DELETE",
            })
            const data = await response.json();
            if (!data.success) {
                throw new Error(data.message);
                }
           
            setTasks(prev => prev.filter(p => p.id !== taskId));    
        }
        const updateTask = async updatedTask => {
            const response = await fetch(`${VITE_API_URL}/tasks/${updatedTask.id}`, {
                method: "PUT",
                headers: {
                "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedTask)
            })
            const data = await response.json();
            if (!data.success) {
                throw new Error(data.message);
                }
           
            setTasks(prev => prev.map(p => p.id === updatedTask.id ? data.task : p));
          
        }
        //Rendere disponibili le funzioni e la lista dei task restituendole come valore dell'hook.
        return {tasks, addTask, removeTask, updateTask}
}



