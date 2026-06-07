import { useListMessageThreads, useListMessages, getListMessagesQueryKey, useSendMessage } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, Send } from "lucide-react";
import { useState } from "react";

export default function TenantMessages() {
  const { data: threads, isLoading: threadsLoading } = useListMessageThreads();
  const [activeThreadId, setActiveThreadId] = useState<number | null>(null);
  const [newMessage, setNewMessage] = useState("");
  
  const { data: messages, isLoading: messagesLoading } = useListMessages(
    { threadId: activeThreadId || 0 },
    { query: { enabled: !!activeThreadId, queryKey: getListMessagesQueryKey({ threadId: activeThreadId || 0 }) } }
  );
  
  const sendMutation = useSendMessage();

  const handleSend = () => {
    if (!activeThreadId || !newMessage.trim()) return;
    
    sendMutation.mutate({
      data: {
        threadId: activeThreadId,
        body: newMessage
      }
    }, {
      onSuccess: () => setNewMessage("")
    });
  };

  // Auto-select first thread if available
  if (!activeThreadId && threads && threads.length > 0) {
    setActiveThreadId(threads[0].id);
  }

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-8rem)] max-h-[800px]">
      <div className="shrink-0">
        <h1 className="text-3xl font-bold tracking-tight">Messages</h1>
        <p className="text-muted-foreground">Contact your property manager.</p>
      </div>

      <Card className="flex-1 flex overflow-hidden min-h-0">
        {/* Threads sidebar - hidden on small screens if a thread is active */}
        <div className={`w-full md:w-1/3 border-r flex flex-col bg-muted/10 ${activeThreadId ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-4 border-b font-semibold bg-background shrink-0">
            Conversations
          </div>
          <div className="flex-1 overflow-y-auto">
            {threadsLoading ? (
              <div className="p-4 space-y-4">
                {[...Array(3)].map((_, i) => <div key={i} className="h-16 bg-muted/50 rounded animate-pulse"></div>)}
              </div>
            ) : threads?.length === 0 ? (
              <div className="p-6 text-center text-muted-foreground text-sm">
                No active conversations.
              </div>
            ) : (
              <div className="divide-y">
                {threads?.map(thread => (
                  <div 
                    key={thread.id} 
                    className={`p-4 cursor-pointer transition-colors ${activeThreadId === thread.id ? 'bg-primary/5 border-l-4 border-l-primary' : 'hover:bg-muted/30 border-l-4 border-l-transparent'}`}
                    onClick={() => setActiveThreadId(thread.id)}
                  >
                    <div className="font-medium truncate">{thread.subject}</div>
                    <div className="text-xs text-muted-foreground mt-1 truncate">
                      {thread.lastMessage || 'Start conversation...'}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Message area */}
        <div className={`flex-1 flex flex-col bg-background ${!activeThreadId ? 'hidden md:flex' : 'flex'}`}>
          {activeThreadId ? (
            <>
              <div className="p-4 border-b flex items-center shadow-sm z-10 shrink-0">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="md:hidden mr-2"
                  onClick={() => setActiveThreadId(null)}
                >
                  Back
                </Button>
                <div>
                  <h3 className="font-semibold">{threads?.find(t => t.id === activeThreadId)?.subject}</h3>
                  <p className="text-xs text-muted-foreground">Property Manager</p>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/5">
                {messagesLoading ? (
                  <div className="space-y-4">
                    <div className="w-2/3 h-12 bg-muted rounded-xl rounded-tl-none animate-pulse"></div>
                    <div className="w-2/3 h-16 bg-muted rounded-xl rounded-tr-none ml-auto animate-pulse"></div>
                  </div>
                ) : messages?.map(msg => (
                  <div 
                    key={msg.id} 
                    className={`flex flex-col max-w-[80%] ${msg.senderId ? 'items-end ml-auto' : 'items-start'}`}
                  >
                    <div className="text-[10px] text-muted-foreground mb-1 px-1">
                      {msg.senderName} • {new Date(msg.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </div>
                    <div 
                      className={`p-3 rounded-2xl ${msg.senderId ? 'bg-primary text-primary-foreground rounded-tr-none' : 'bg-muted text-foreground rounded-tl-none'}`}
                    >
                      {msg.body}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-4 border-t bg-background shrink-0">
                <div className="flex gap-2">
                  <Textarea 
                    placeholder="Type your message..." 
                    className="min-h-[80px] resize-none"
                    value={newMessage}
                    onChange={e => setNewMessage(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                      }
                    }}
                  />
                  <Button 
                    className="h-auto w-12 shrink-0" 
                    disabled={!newMessage.trim() || sendMutation.isPending}
                    onClick={handleSend}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground p-6">
              <MessageSquare className="w-12 h-12 mb-4 opacity-20" />
              <p>Select a conversation to start messaging</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}