type ChatBubbleProps = {
  role: "ai" | "user";
  message: string;
  timestamp?: string;
};

export function ChatBubble({ role, message, timestamp }: ChatBubbleProps) {
  const isUser = role === "user";

  return (
    <div className="flex w-full gap-3">
      <div className={`flex-1 ${isUser ? "items-end" : "items-start"} flex`}>
        <div
          className={`max-w-[70%] rounded-3xl px-5 py-4 text-sm leading-relaxed shadow-soft ${
            isUser
              ? "bg-nimbus-blue-500 text-white"
              : "bg-white text-nimbus-slate"
          }`}
        >
          <p>{message}</p>
          {timestamp ? (
            <span
              className={`mt-3 block text-xs font-medium ${
                isUser ? "text-white/80" : "text-nimbus-slate/60"
              }`}
            >
              {timestamp}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
