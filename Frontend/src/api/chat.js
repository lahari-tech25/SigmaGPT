import api from "./axios";

export const sendMessage = (threadId, message) =>
  api.post("/chat", { threadId, message });
