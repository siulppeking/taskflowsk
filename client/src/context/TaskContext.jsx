import { createContext, useContext, useState } from "react";
import { createTaskService, dashboardService, findAllTasksService } from "../services/task.services";

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {

    const [data, setData] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fetchDashboard = async () => {
        try {
            setLoading(true);
            const data = await dashboardService();
            setData(data);
        } catch (error) {
            setError(error?.response?.data?.message || 'An error occurred while fetching the dashboard data.');
        } finally {
            setLoading(false);
        }
    }

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const tasks = await findAllTasksService();
            setTasks(tasks);
        } catch (error) {
            setError(error?.response?.data?.message || 'An error occurred while fetching tasks.');
        } finally {
            setLoading(false);
        }
    }

    const createTask = async (taskData) => {
        try {
            setIsSubmitting(true);
            setError(null);
            const newTask = await createTaskService(taskData);
            return newTask;
        } catch (error) {
            setError(error?.response?.data?.message || 'An error occurred while creating the task.');
        } finally {
            setIsSubmitting(false);
        }
    }


    return (
        <TaskContext.Provider value={{
            data,
            tasks,
            loading,
            error,
            isSubmitting,

            fetchDashboard,
            fetchTasks,
            createTask
        }}>
            {children}
        </TaskContext.Provider>
    )
}

export const useTask = () => {
    const context = useContext(TaskContext);
    if (!context) {
        throw new Error("useTask must be used within a TaskProvider");
    }
    return context;
}