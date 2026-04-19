import { useState } from "react";

export default function ChatPage() {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, `You: ${input}`]);

    // Mock AI response (replace later)
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        "AI: This is a placeholder response",
      ]);
    }, 500);

    setInput("");
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Health AI Assistant</h2>

      <div style={{ minHeight: "300px", marginBottom: "1rem" }}>
        {messages.map((msg, i) => (
          <div key={i}>{msg}</div>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask about health data..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}