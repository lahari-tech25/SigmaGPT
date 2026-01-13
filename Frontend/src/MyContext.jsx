// MyContext.jsx
import { createContext, useState } from "react";

export const MyContext = createContext();

export const MyProvider = ({ children }) => {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [prevChats, setPrevChats] = useState([]);
  const [currThreadId, setCurrThreadId] = useState(null);
  const [newChat, setNewChat] = useState(true);

  return (
    <MyContext.Provider
      value={{
        prompt,
        setPrompt,
        reply,
        setReply,
        prevChats,
        setPrevChats,
        currThreadId,
        setCurrThreadId,
        newChat,
        setNewChat
      }}
    >
      {children}
    </MyContext.Provider>
  );
};
