import { useListMessageThreads } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MessageSquare, Search, Plus } from "lucide-react";

export default function Messages() {
  const { data: threads, isLoading } = useListMessageThreads();

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Messages</h1>
          <p className="text-muted-foreground">Communicate with your tenants.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Message
        </Button>
      </div>

      <div className="bg-card border rounded-xl overflow-hidden flex flex-1 min-h-0 shadow-sm">
        {/* Thread List Sidebar */}
        <div className="w-full md:w-1/3 border-r flex flex-col h-full bg-muted/10">
          <div className="p-4 border-b shrink-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search messages..." className="pl-9 bg-background" />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {isLoading ? (
              <div className="p-4 space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-20 bg-muted/50 rounded animate-pulse"></div>
                ))}
              </div>
            ) : threads?.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                <MessageSquare className="w-8 h-8 mx-auto mb-3 opacity-20" />
                <p>No messages yet.</p>
              </div>
            ) : (
              <div className="divide-y">
                {threads?.map(thread => (
                  <div key={thread.id} className="p-4 hover:bg-muted/30 cursor-pointer transition-colors">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-medium truncate pr-2">{thread.subject}</h4>
                      <span className="text-xs text-muted-foreground shrink-0">
                        {new Date(thread.lastMessageAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-primary truncate mb-1">
                      {thread.participantNames.join(', ')}
                    </p>
                    <p className="text-sm text-muted-foreground truncate line-clamp-1">
                      {thread.lastMessage || 'No messages'}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Message Content Area */}
        <div className="hidden md:flex flex-col flex-1 h-full bg-background">
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
            <MessageSquare className="w-16 h-16 mb-4 opacity-20" />
            <h3 className="text-lg font-medium text-foreground">Select a conversation</h3>
            <p>Choose a message thread from the list to view it here.</p>
          </div>
        </div>
      </div>
    </div>
  );
}