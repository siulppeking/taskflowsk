import { TaskList } from "../components/TaskList";
import { Link } from "react-router-dom";

export const Task = () => {

    return (
        <div>
            <h1>Task</h1>

            <Link to="/task-new">Create New Task</Link>

            <TaskList />
        </div>
    )
}
