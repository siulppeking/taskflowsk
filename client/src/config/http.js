import { create } from 'axios'

const http = create({
    baseURL: import.meta.env.VITE_BASE_API,
    headers: {
        'Content-Type': 'application/json',
    },
});

export default http;