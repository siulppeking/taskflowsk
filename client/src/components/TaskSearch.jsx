import { useSearchParams } from "react-router-dom";
import { useTask } from "../context/TaskContext";
import { useEffect } from "react";

export const TaskSearch = () => {
    const [searchParams] = useSearchParams();

    const title = searchParams.get('title');

    const { tasks, findTasksByTitle, loading, error } = useTask();

    useEffect(() => {
        if (title) {
            findTasksByTitle(title);
        }
    }, [title]);

    if (loading) return <div>Loading...</div>;

    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <h1>Search Tasks: {title}</h1>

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
