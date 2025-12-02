
import axios from "axios";

const api = axios.create({
    baseURL : "http://localhost:8001/todo"
});

//Get the notes data

export const fetchData = async() => {
    const response = await api.get("/getAll");
    return response.data.data
}

//Post the notes data

export const postData = async(payload) => {
    const response = await api.post("/create", payload);
    return response.data.data;
}

//Delete the data

export const deleteData = async(id) => {
    const response = await api.delete(`/delete/${id}`);
    return response.data.data;
}

//View a single todo

export const viewData = async (id) => {
    const response = await api.get(`/getById/${id}`);
    return await response.data.data
}