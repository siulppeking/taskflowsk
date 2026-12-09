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