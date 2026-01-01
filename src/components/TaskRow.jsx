import { memo } from "react"
import { Link } from "react-router-dom";



const TaskRow = memo(({ task }) => {
    // funzione per nominare le classi degli status 
    const statusClassName = task.status.replace(" ", "").toLowerCase()
    return (
        <tr>
            <td><Link to={`/task/${task.id}`}>{task.title}</Link></td>
            <td className={statusClassName}>{task.status}</td>
            <td>{new Date(task.createdAt).toLocaleDateString()}</td>
        </tr >
    )





})

export default TaskRow