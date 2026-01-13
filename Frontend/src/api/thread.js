import api from "./axios";

export const getThreads = () => api.get("/thread");

export const createThread = (title) => api.post("/thread", { title });

export const getThreadMessages = (threadId) =>
  api.get(`/thread/${threadId}`);

export const deleteThreadById = (threadId) =>
  api.delete(`/thread/${threadId}`);
