import http from "../config/http";

export const dashboardService = async () => {
    const response = await http.get("/tasks/dashboard");
    return response.data;
};