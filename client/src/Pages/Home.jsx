
import { useState } from "react";
import Navbar from "../components/Navbar";
import ChatWindow from "../components/Chatwindow";
import ChatInput from "../components/ChatInput";
import axios from "axios";

const Home = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input;

    setMessages((prev) => [
      ...prev,
      { message: userMessage, sender: "user" },
    ]);

    setInput("");
    setLoading(true);

    try {
      const getAnswer = await axios.post(
        "http://localhost:4000/prompt",
        { msg: userMessage }
      );

      setMessages((prev) => [
        ...prev,
        { message: getAnswer.data.reply, sender: "ai" },
      ]);

    } catch (error) {
      console.log(error);

      setMessages((prev) => [
        ...prev,
        { message: "Something went wrong. Please try again.", sender: "ai" },
      ]);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Navbar />
      <ChatWindow messages={messages} />
      <ChatInput
        input={input}
        setInput={setInput}
        handleSend={handleSend}
        loading={loading}
      />
    </div>
  );
};

export default Home;
