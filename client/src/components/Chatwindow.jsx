
import Message from "./Message";

const ChatWindow = ({ messages }) => {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      {messages.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center text-center">
          <h2 className="text-3xl font-bold text-gray-800">
            Hello! How can I help you?
          </h2>
          <p className="text-gray-500 mt-3">
            Ask me anything and let's get started.
          </p>
        </div>
      ) : (
        messages.map((msg, index) => (
          <Message
            key={index}
            message={msg.message}
            sender={msg.sender}
          />
        ))
      )}
    </div>
  );
};

export default ChatWindow;
