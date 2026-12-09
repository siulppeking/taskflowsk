import { useEffect } from "react"
import { useTask } from "../context/TaskContext";

export const Dashboard = () => {

    const { data, loading, fetchDashboard } = useTask();


    useEffect(() => {
        fetchDashboard();
    }, []);

    if (loading) {
        return <p>Loading...</p>
    }

    return (
        <div>
            <h1>Task Dashboard</h1>
            <p>Total Tasks: {data.totalTasks}</p>
            <p>Pending Tasks: {data.pendingTasks}</p>
            <p>In Progress Tasks: {data.inProgressTasks}</p>
            <p>Completed Tasks: {data.completedTasks}</p>
        </div>
    )
}
