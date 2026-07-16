import { useState, useRef, useEffect } from "react";
import { callAI } from "../lib/api";

/**
 * mode: the ai.js case to call ("listing-chat" | "concierge")
 * contextPayload: extra fields merged into every call (e.g. { listing } or { listings })
 * History is capped client-side to keep token cost bounded as the
 * conversation grows — see ai.js, which also caps it server-side.
 */
export default function ChatPanel({
  mode,
  contextPayload,
  placeholder,
  emptyText,
  tone = "light",
}) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function handleSend() {
    const text = input.trim();
    if (!text || loading) return;

    const nextMessages = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const data = await callAI(mode, {
        ...contextPayload,
        history: nextMessages.slice(-6),
        message: text,
      });
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const isDark = tone === "dark";
  const bubbleUser = isDark
    ? "bg-gold-light/15 text-ivory"
    : "bg-charcoal/5 text-charcoal";
  const bubbleAssistant = isDark
    ? "bg-charcoal-light text-ivory/85"
    : "bg-ivory border border-charcoal/10 text-charcoal/80";
  const borderColor = isDark ? "border-ivory/15" : "border-charcoal/15";
  const textMuted = isDark ? "text-ivory/40" : "text-charcoal/40";

  return (
    <div className={`flex flex-col border ${borderColor}`}>
      <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-72 min-h-[120px]">
        {messages.length === 0 && (
          <p className={`text-sm ${textMuted}`}>{emptyText}</p>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`text-sm px-3 py-2 max-w-[85%] leading-relaxed ${
              m.role === "user" ? `ml-auto ${bubbleUser}` : bubbleAssistant
            }`}
          >
            {m.content}
          </div>
        ))}
        {loading && <p className={`text-xs ${textMuted}`}>Thinking...</p>}
        {error && <p className="text-xs text-red-500/80">{error}</p>}
        <div ref={bottomRef} />
      </div>

      <div className={`flex border-t ${borderColor}`}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder={placeholder}
          className={`flex-1 px-4 py-4 text-sm outline-none ${
            isDark
              ? "bg-ivory/[0.04] text-ivory placeholder:text-ivory/40 focus:bg-ivory/[0.07]"
              : "bg-charcoal/[0.03] text-charcoal placeholder:text-charcoal/45 focus:bg-charcoal/[0.05]"
          }`}
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className={`px-5 text-xs uppercase tracking-[0.1em] font-medium disabled:opacity-30 transition-colors ${
            isDark
              ? "bg-gold-light/20 text-gold-light hover:bg-gold-light/30"
              : "bg-gold-deep/10 text-gold-deep hover:bg-gold-deep/20"
          }`}
        >
          Send
        </button>
      </div>
    </div>
  );
}
