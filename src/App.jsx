import { useState } from "react";
import axios from "axios";

export default function App() {
  const [auth, setAuth] = useState(() => {
    const saved = localStorage.getItem("auth");
    return saved ? JSON.parse(saved) : null;
  });

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  // --- Login logic ---
  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "student@example.com" && password === "P@ssword!") {
      const session = { username };
      setAuth(session);
      localStorage.setItem("auth", JSON.stringify(session));
      setError("");
    } else {
      setError("Invalid credentials");
    }
  };

  const handleLogout = () => {
    setAuth(null);
    localStorage.removeItem("auth");
    setPrompt("");
    setResponse("");
  };

  // --- AI prompt logic ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponse("");

    try {
      const res = await axios.post(
        "https://api.openai.com/v1/completions",
        {
          model: "text-davinci-003",
          prompt,
          max_tokens: 100,
        },
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );
      setResponse(res.data.choices[0].text.trim());
    } catch (err) {
      setResponse("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // --- Render ---
  if (!auth) {
    return (
      <div className="login-container">
        <div className="login-card">
          <h2> Smart Assistant Login</h2>
          <p className="subtitle">Sign in to start chatting </p>
          <form onSubmit={handleLogin}>
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Sign In</button>
          </form>
          {error && <p className="error">{error}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Smart Assistant</h1>
      <p>Welcome, {auth.username}</p>
      <button onClick={handleLogout}>Logout</button>

      <form onSubmit={handleSubmit}>
        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask Smart Assistant..."
        />
        <button type="submit" disabled={loading}>
          {loading ? "Thinking..." : "Submit"}
        </button>
      </form>

      <div className="response">
        <h3>Response:</h3>
        <p>{response}</p>
      </div>
    </div>
  );
}
