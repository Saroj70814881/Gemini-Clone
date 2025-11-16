import { createContext, useState } from "react";
import runChat from "../compenent/Config/gemini";

export const Context = createContext();

const ContextProvider = ({ children }) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");


  // const onSent = async(prompt)=>{

  // }

  const newChat = () => {
    setShowResult(false);
    setLoading(false);
    setResultData("");
    setRecentPrompt("");
    setInput("");
  };

  const onSent = async () => {
    if (!input.trim()) return;

    setShowResult(true);
    setLoading(true);
    setRecentPrompt(input);
    setPrevPrompts((prev) => [...prev, input]);

    const response = await runChat(input);

    let parts = response.split("**");
    let formatted = "";

    for (let i = 0; i < parts.length; i++) {
      if (i % 2 === 1) {
        formatted += "<b>" + parts[i] + "</b>";
      } else {
        formatted += parts[i];
      }
    }

    formatted = formatted.replace(/\n/g, "<br/>");
    setResultData(formatted);

    setLoading(false);
    setInput("");
  };

  const contextValue = {
    prevPrompts,
    setPrevPrompts,
    onSent,
    setRecentPrompt,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    newChat,
  };

  return (
    <Context.Provider value={contextValue}>
      {children}
    </Context.Provider>
  );
};

export default ContextProvider;
