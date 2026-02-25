import axios from "axios";

// Backend base URL
const BASE_URL = "http://localhost:8080/api/todos";

export const getAllTodos = () => axios.get(BASE_URL);

export const createTodo = (todo) => axios.post(BASE_URL, todo);

export const updateTodo = (id, todo) => axios.put(`${BASE_URL}/${id}`, todo);

export const deleteTodo = (id) => axios.delete(`${BASE_URL}/${id}`);