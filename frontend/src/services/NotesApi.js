import { api } from "./api"; 

//Get the notes

export const fetchNotes = async() => {
    const response = await api.get("/getAll");
    return response.data.data;
}

//Delete the note

export const deleteNote = async(id) => {
    const response = await api.delete(`/delete/${id}`);
    return response.data.data
}

//Add the note

export const addNotes = async (payload) => {
    const response = await api.post("/create", payload);
    return response.data.data
}

//View the note by id

export const viewNote = async (id) => {
    const response = await api.get(`/getById/${id}`);
    return response.data.data
}

//Edit the note

export const editNote = async (id, payload) => {
    const response = await api.put(`/update/${id}`, payload);
    return response.data.data
}