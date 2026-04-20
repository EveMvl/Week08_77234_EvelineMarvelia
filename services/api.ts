import axios from 'axios';

// Get the API URL from the environment variable with a hardcoded fallback
const ENV = process.env.EXPO_PUBLIC_API_URL || "https://jsonplaceholder.typicode.com/";

export const getPosts = () => {
    return axios.get(ENV + "posts?_limit=10");
}

export const getPostDetail = (id: number) => {
    return axios.get(ENV + "posts/" + id);
}

export const getUserDetail = (id: number) => {
    return axios.get(ENV + "users/" + id);
}

export const postData = (data: { title: string; body: string; userId: number }) => {
    return axios.post(ENV + "posts", data);
}

// Assignment 2: Retrieve Comments for a Post
export const getPostComments = (id: number) => {
    return axios.get(ENV + "posts/" + id + "/comments");
}
