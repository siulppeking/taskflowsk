import { useEffect, useState } from "react"
import { dashboardService } from "../services/task.services";

export const Task = () => {

    const [data, setData] = useState({
        totalTasks: 0,
        pendingTasks: 0,
        inProgressTasks: 0,
        completedTasks: 0
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const dashboard = async () => {
            try {
                const data = await dashboardService();
                setData(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        dashboard();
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
