import http from "../config/http";

export const dashboardService = async () => {
    const response = await http.get("/tasks/dashboard");
    return response.data;
};

export const findAllTasksService = async () => {
    const response = await http.get("/tasks");
    return response.data;
};

export const createTaskService = async (data) => {
    const response = await http.post("/tasks", data);
    return response.data;
};

export const findTaskByIdService = async (id) => {
    const response = await http.get(`/tasks/${id}`);
    return response.data;
};

export const updateTaskService = async (id, data) => {
    const response = await http.put(`/tasks/${id}`, data);
    return response.data;
};

export const deleteTaskService = async (id) => {
    const response = await http.delete(`/tasks/${id}`);
    return response.data;
};

export const inProgressTaskService = async (id) => {
    const response = await http.put(`/tasks/${id}/in-progress`);
    return response.data;
};

export const completeTaskService = async (id) => {
    const response = await http.put(`/tasks/${id}/complete`);
    return response.data;
};

export const findTasksByTitleService = async (title) => {
    const response = await http.get(`/tasks/search?title=${title}`);
    return response.data;
};

export const findTasksByStatusAndPriorityService = async (status, priority) => {
    const response = await http.get(`/tasks/filter?status=${status}&priority=${priority}`);
    return response.data;
};