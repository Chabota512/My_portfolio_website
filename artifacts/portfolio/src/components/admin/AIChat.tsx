import { useState, useRef, useEffect } from "react";
import { useListGeminiConversations, useCreateGeminiConversation, useGetGeminiConversation } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Plus, Loader2, MessageSquare, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

export function AIChat() {
  const { data: conversations, isLoading: loadingConversations, refetch: refetchConversations } = useListGeminiConversations();
  const createConversation = useCreateGeminiConversation();
  
  const [activeId, setActiveId] = useState<number | null>(null);

  const handleNewChat = () => {
    createConversation.mutate(
      { data: { title: `Admin Chat ${new Date().toLocaleDateString()}` } },
      {
        onSuccess: (newConv) => {
          setActiveId(newConv.id);
          refetchConversations();
        }
      }
    );
  };

  // Set initial active chat
  useEffect(() => {
    if (conversations && conversations.length > 0 && !activeId) {
      setActiveId(conversations[0].id);
    }
  }, [conversations, activeId]);

  return (
    <div className="h-full flex bg-background/50">
      {/* Sidebar */}
      <div className="w-64 border-r border-border bg-card/30 flex flex-col hidden md:flex">
        <div className="p-4 border-b border-border">
          <Button onClick={handleNewChat} className="w-full gap-2 font-medium" disabled={createConversation.isPending}>
            {createConversation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            New Chat
          </Button>
        </div>
        <ScrollArea className="flex-1 p-2">
          {loadingConversations ? (
            <div className="flex justify-center p-4"><Loader2 className="h-4 w-4 animate-spin text-muted-foreground" /></div>
          ) : (
            <div className="space-y-1">
              {conversations?.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setActiveId(conv.id)}
                  className={cn(
                    "w-full text-left px-3 py-2 text-sm rounded-md transition-colors truncate flex items-center gap-2",
                    activeId === conv.id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary"
                  )}
                >
                  <MessageSquare className="h-3 w-3 shrink-0" />
                  <span className="truncate">{conv.title}</span>
                </button>
              ))}
            </div>
          )}
        </ScrollArea>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {activeId ? (
          <ChatThread conversationId={activeId} />
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground flex-col gap-4">
            <Bot className="h-12 w-12 opacity-20" />
            <p>Select or create a conversation to start.</p>
            <Button onClick={handleNewChat} variant="outline" className="md:hidden">New Chat</Button>
          </div>
        )}
      </div>
    </div>
  );
}

function ChatThread({ conversationId }: { conversationId: number }) {
  const { data: conversation, isLoading, refetch } = useGetGeminiConversation(conversationId, { query: { queryKey: ['getGeminiConversation', conversationId] } });
  
  const [input, setInput] = useState("");
  const [streamingMessage, setStreamingMessage] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const messages = conversation?.messages || [];

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingMessage]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isStreaming) return;

    const userMsg = input.trim();
    setInput("");
    setIsStreaming(true);
    setStreamingMessage("");

    // Optimistically we could add user message, but refetching handles it simply for now.
    // However, since we are streaming, we need the SSE approach.

    try {
      const response = await fetch(`/api/gemini/conversations/${conversationId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: userMsg }),
        credentials: 'include'
      });

      if (!response.ok) throw new Error("Failed to send message");

      const reader = response.body!.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        
        // Very basic SSE parsing: extract data from lines starting with "data: "
        const lines = chunk.split('\n');
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.replace('data: ', '').trim();
            if (dataStr === '[DONE]') continue;
            try {
              const data = JSON.parse(dataStr);
              if (data.content) {
                setStreamingMessage(prev => prev + data.content);
              }
            } catch (e) {
              // ignore parse errors for partial chunks
            }
          }
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsStreaming(false);
      setStreamingMessage("");
      refetch(); // Reload full message history
    }
  };

  if (isLoading) {
    return <div className="flex-1 flex justify-center items-center"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>;
  }

  return (
    <>
      <div className="p-4 border-b border-border bg-card/50 backdrop-blur-sm shrink-0">
        <p className="text-sm font-mono text-muted-foreground flex items-center gap-2">
          <Bot className="h-4 w-4" />
          Your engineering AI assistant. Ask about your projects, get feedback, brainstorm ideas.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-32" ref={scrollRef}>
        {messages.map((msg) => (
          <div key={msg.id} className={cn("flex", msg.role === 'user' ? "justify-end" : "justify-start")}>
            <div className={cn(
              "max-w-[85%] rounded-2xl px-4 py-3 text-sm",
              msg.role === 'user' 
                ? "bg-primary text-primary-foreground font-medium" 
                : "bg-secondary text-secondary-foreground font-mono"
            )}>
              <div className="whitespace-pre-wrap">{msg.content}</div>
            </div>
          </div>
        ))}
        {isStreaming && (
          <div className="flex justify-start">
            <div className="max-w-[85%] rounded-2xl px-4 py-3 text-sm bg-secondary text-secondary-foreground font-mono">
              <div className="whitespace-pre-wrap">{streamingMessage}</div>
              <span className="inline-block w-2 h-4 bg-primary ml-1 animate-pulse" />
            </div>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent pb-6 md:pb-4">
        <form onSubmit={handleSend} className="max-w-3xl mx-auto relative flex items-center">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Message Gemini..."
            className="pr-12 bg-card border-border shadow-sm font-sans"
            disabled={isStreaming}
          />
          <Button 
            type="submit" 
            size="icon" 
            variant="ghost" 
            className="absolute right-1 top-1 bottom-1 h-auto text-muted-foreground hover:text-primary"
            disabled={!input.trim() || isStreaming}
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </>
  );
}
