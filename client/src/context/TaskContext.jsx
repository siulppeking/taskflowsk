import { createContext, useContext, useState } from "react";
import { completeTaskService, createTaskService, dashboardService, deleteTaskService, findAllTasksService, findTaskByIdService, findTasksByStatusAndPriorityService, findTasksByTitleService, inProgressTaskService, updateTaskService } from "../services/task.services";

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

    const findTaskById = async (id) => {
        try {
            const task = await findTaskByIdService(id);
            return task;
        } catch (error) {
            setError(error?.response?.data?.message || 'An error occurred while fetching the task.');
        }
    }

    const updateTask = async (id, taskData) => {
        try {
            setIsSubmitting(true);
            setError(null);
            const updatedTask = await updateTaskService(id, taskData);
            return updatedTask;
        } catch (error) {
            setError(error?.response?.data?.message || 'An error occurred while updating the task.');
        } finally {
            setIsSubmitting(false);
        }
    }

    const deleteTask = async (id) => {
        try {
            setError(null);
            await deleteTaskService(id);
        } catch (error) {
            setError(error?.response?.data?.message || 'An error occurred while deleting the task.');
        } finally {
            setIsSubmitting(false);
        }
    }

    const inProgressTask = async (id) => {
        try {
            setError(null);
            const updatedTask = await inProgressTaskService(id);
            return updatedTask;
        } catch (error) {
            setError(error?.response?.data?.message || 'An error occurred while updating the task status to in progress.');
        } finally {
            setIsSubmitting(false);
        }
    }

    const completeTask = async (id) => {
        try {
            setError(null);
            const updatedTask = await completeTaskService(id);
            return updatedTask;
        } catch (error) {
            setError(error?.response?.data?.message || 'An error occurred while updating the task status to complete.');
        } finally {
            setIsSubmitting(false);
        }
    }

    const findTasksByTitle = async (title) => {
        try {
            setLoading(true);
            const tasks = await findTasksByTitleService(title);
            setTasks(tasks);
        } catch (error) {
            setError(error?.response?.data?.message || 'An error occurred while searching for tasks by title.');
        } finally {
            setLoading(false);
        }
    }

    const findTasksByStatusAndPriority = async (status, priority) => {
        try {
            setLoading(true);
            const tasks = await findTasksByStatusAndPriorityService(status, priority);
            setTasks(tasks);
        } catch (error) {
            setError(error?.response?.data?.message || 'An error occurred while filtering tasks by status and priority.');
        } finally {
            setLoading(false);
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
            createTask,
            findTaskById,
            updateTask,
            deleteTask,
            inProgressTask,
            completeTask,
            findTasksByTitle,
            findTasksByStatusAndPriority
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