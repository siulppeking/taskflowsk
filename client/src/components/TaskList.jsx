import { useEffect } from "react";
import { useTask } from "../context/TaskContext"

export const TaskList = () => {

    const { tasks, loading, error, fetchTasks } = useTask();

    useEffect(() => {
        fetchTasks();
    }, []);

    if (loading) {
        return <p>Loading...</p>
    }

    if (error) {
        return <p>Error: {error}</p>
    }
    return (
        <div>
            <h1>Task List</h1>

            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Priority</th>
                        <th>Due Date</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.map((task) => (
                        <tr key={task.id}>
                            <td>{task.title}</td>
                            <td>{task.description}</td>
                            <td>{task.priority}</td>
                            <td>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : ''}</td>
                            <td>{task.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
