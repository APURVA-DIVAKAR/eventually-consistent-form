import { useState, useRef, useEffect } from "react";
import { submitForm } from "./mockApi";

const MAX_RETRIES = 3;

export default function App() {
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("idle");
  const [retryCount, setRetryCount] = useState(0);

  // Guards
  const completedRef = useRef(false);
  const requestIdRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!(status === "idle" || status === "success" || status === "failed")) return;

    completedRef.current = false;
    requestIdRef.current = crypto.randomUUID();
    setStatus("idle");      // 🔁 reset UI
    setRetryCount(1);       // start again
  };


  const sendRequest = async () => {
    if (completedRef.current) return;

    setStatus(retryCount === 1 ? "pending" : "retrying");

    try {
      await submitForm({ email, amount }, requestIdRef.current);

      if (completedRef.current) return;

      completedRef.current = true;
      setStatus("success");
    } catch (err) {
      if (err.status === 503 && retryCount < MAX_RETRIES) {
        setRetryCount(prev => prev + 1);
      } else {
        setStatus("failed");
      }
    }
  };

  useEffect(() => {
    if (retryCount === 0) return;
    if (retryCount > MAX_RETRIES) return;
    if (completedRef.current) return;

    const timer = setTimeout(() => {
      sendRequest();
    }, 1000 * retryCount);

    return () => clearTimeout(timer);
  }, [retryCount]);

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h2>Eventually Consistent Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "pending" || status === "retrying"}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          required
          onChange={(e) => setAmount(e.target.value)}
          disabled={status === "pending" || status === "retrying"}
        />

        <button type="submit" disabled={!(status === "idle" || status === "success" || status === "failed")}>
          Submit
        </button>
      </form>

      <div style={{ marginTop: "1rem" }}>
        {status === "pending" && <p>Submitting…</p>}
        {status === "retrying" && (
          <p>Retrying ({retryCount}/{MAX_RETRIES})…</p>
        )}
        {status === "success" && <p>Submitted successfully</p>}
        {status === "failed" && (
          <p>Failed after retries. Try again.</p>
        )}
      </div>
    </div>
  );
}
