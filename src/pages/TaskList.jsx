import { useCallback, useContext, useMemo, useState } from "react"
import { GlobalContext } from "../context/GlobalContext"
import TaskRow from "../components/TaskRow";


//Funzione Debounce generica
function debounce(callback, delay) {
    let timer
    return (value) => {
        clearTimeout(timer)
        timer = setTimeout(() => {
            callback(value)
        }, delay)
    }
}

export default function TaskList() {




    const { tasks } = useContext(GlobalContext)

    const [sortBy, setSortBy] = useState("createdAt")
    const [sortOrder, setSortOrder] = useState(1)

    const [searchQuery, setSearchQuery] = useState("")

    const debounceSetSearchQuery = useCallback(debounce(setSearchQuery, 500), [])

    const handleSortAndOrder = columnName => {

        console.log("cc");


        if (sortBy === columnName) {
            setSortOrder(prev => prev * -1)
        } else {
            setSortBy(columnName)
            setSortOrder(1)
        }

    }

    const sortedAndFilteredTasks = useMemo(() => {
        return [...tasks]
            .filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()))
            .sort((a, b) => {
                let comparison;
                if (sortBy === "title") {
                    comparison = a.title.localeCompare(b.title)
                } else if (sortBy === "status") {
                    const statusValues = ["To do", "Doing", "Done"]
                    const indexA = statusValues.indexOf(a.status)
                    const indexB = statusValues.indexOf(b.status)
                    comparison = indexA - indexB
                }
                else if (sortBy === "createdAt") {
                    const dateA = new Date(a.createdAt).getTime()
                    const dateB = new Date(b.createdAt).getTime()
                    comparison = dateA - dateB
                }

                return comparison * sortOrder

            })




    }, [tasks, sortBy, sortOrder, searchQuery])




    return (


        <div className="tasklist">
            <h1>Lista Task</h1>
            <input
                type="text"
                //togliere il value mantenedo l onChange con il debounce

                onChange={e => debounceSetSearchQuery(e.target.value)}
            />
            <table>
                <thead>
                    <tr>

                        <th className="order" onClick={() => handleSortAndOrder("title")}>Nome
                            {sortBy === "title" && (sortOrder === 1 ? "▼" : "▲")}

                        </th>

                        <th className="order" onClick={() => handleSortAndOrder("status")}>Stato
                            {sortBy === "status" && (sortOrder === 1 ? "▼" : "▲")}
                        </th>
                        <th className="order" onClick={() => handleSortAndOrder("createdAt")}>Data di Creazione
                            {sortBy === "createdAt" && (sortOrder === 1 ? "▼" : "▲")}
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {sortedAndFilteredTasks.map(task => (
                        <TaskRow key={task.id} task={task} />
                    ))}
                </tbody>

            </table>



        </div >
    )

}