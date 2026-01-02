import { Header } from "@/components/Header";
import { ChatBubble } from "@/components/ChatBubble";
import { TypingIndicator } from "@/components/TypingIndicator";
import { ChatInput } from "@/components/ChatInput";

const conversation = [
  {
    role: "ai" as const,
    message:
      "Hello, I’m NextNimbus — your on-call marketing and customer success partner. How can I help accelerate your growth today?",
    timestamp: "08:45 AM"
  },
  {
    role: "user" as const,
    message:
      "We’re launching a new product line next month. I need a launch campaign roadmap and messaging guide.",
    timestamp: "08:46 AM"
  },
  {
    role: "ai" as const,
    message:
      "Absolutely. I’ll outline a 30-day launch rhythm, key customer touchpoints, and sample messaging tailored to your ICP. Is there a flagship feature or offer I should spotlight?",
    timestamp: "08:46 AM"
  }
];

export default function Home() {
  return (
    <main className="gradient-ring flex min-h-screen items-center justify-center px-4 py-10 md:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <Header />
        <section className="flex flex-col gap-6 rounded-3xl bg-white/80 p-6 shadow-soft backdrop-blur-lg md:p-10">
          <div className="flex flex-col gap-6">
            {conversation.map((exchange, index) => (
              <div
                key={index}
                className={`flex ${exchange.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <ChatBubble
                  role={exchange.role}
                  message={exchange.message}
                  timestamp={exchange.timestamp}
                />
              </div>
            ))}
            <div className="flex justify-start">
              <TypingIndicator />
            </div>
          </div>
          <ChatInput />
        </section>
      </div>
    </main>
  );
}
