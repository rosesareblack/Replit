import { useState } from "react";
import { X, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface AIChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AIChatDrawer({ isOpen, onClose }: AIChatDrawerProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hi! I'm your AI writing assistant. I can help you rewrite, expand, summarize, or improve your text. What would you like to do?",
    },
  ]);
  const [input, setInput] = useState("");

  const quickCommands = ["/rewrite", "/expand", "/summarize", "/tone"];

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages([...messages, newMessage]);
    setInput("");

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `I understand you want to ${input}. Let me help you with that...`,
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed right-0 top-0 bottom-0 w-full md:w-[400px] bg-card border-l border-card-border flex flex-col z-20" data-testid="drawer-ai-chat">
      <div className="flex items-center justify-between px-4 py-3 border-b border-card-border">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-base font-semibold">AI Assistant</h2>
        </div>
        <Button
          size="icon"
          variant="ghost"
          onClick={onClose}
          className="h-8 w-8 hover-elevate active-elevate-2"
          data-testid="button-close-drawer"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              data-testid={`message-${message.role}`}
            >
              <div
                className={`max-w-sm px-4 py-2 rounded-lg ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground ml-12"
                    : "bg-muted text-muted-foreground mr-12"
                } ${message.role === "user" ? "rounded-tr-xl rounded-tl-xl rounded-bl-xl" : "rounded-tl-xl rounded-tr-xl rounded-br-xl"}`}
              >
                <p className="text-sm leading-6">{message.content}</p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="border-t border-card-border p-4 space-y-3">
        <div className="flex flex-wrap gap-2">
          {quickCommands.map((cmd) => (
            <Badge
              key={cmd}
              variant="secondary"
              className="cursor-pointer hover-elevate active-elevate-2"
              onClick={() => setInput(cmd)}
              data-testid={`badge-quick-${cmd.replace("/", "")}`}
            >
              {cmd}
            </Badge>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask AI or type / for commands..."
            className="flex-1"
            data-testid="input-ai-chat"
          />
          <Button
            size="icon"
            onClick={handleSend}
            className="hover-elevate active-elevate-2"
            data-testid="button-send-message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
