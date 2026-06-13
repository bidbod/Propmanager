import { useState } from "react";
import {
  useListMessageThreads, useListMessages, useSendMessage,
  useListTenants, useListProperties,
  getListMessageThreadsQueryKey, getListMessagesQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { MessageSquare, Search, Plus, Send } from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

function NewMessageDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const qc = useQueryClient();
  const { data: tenants } = useListTenants();
  const { data: properties } = useListProperties();
  const { toast } = useToast();
  const [form, setForm] = useState({ subject: "", body: "", tenantId: "__none__", propertyId: "__none__" });
  const [loading, setLoading] = useState(false);

  const reset = () => setForm({ subject: "", body: "", tenantId: "__none__", propertyId: "__none__" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.subject || !form.body) return;
    setLoading(true);
    try {
      const res = await fetch("/api/messages/threads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: form.subject,
          body: form.body,
          tenantId: (form.tenantId && form.tenantId !== "__none__") ? parseInt(form.tenantId) : undefined,
          propertyId: (form.propertyId && form.propertyId !== "__none__") ? parseInt(form.propertyId) : undefined,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      qc.invalidateQueries({ queryKey: getListMessageThreadsQueryKey() });
      toast({ title: "Message sent", description: `Thread "${form.subject}" has been created.` });
      onOpenChange(false);
      reset();
    } catch {
      toast({ title: "Error", description: "Failed to send message.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader><DialogTitle>New Message</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="subject">Subject</Label>
            <Input id="subject" placeholder="e.g. Maintenance update" value={form.subject}
              onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Tenant (optional)</Label>
              <Select value={form.tenantId} onValueChange={v => setForm(p => ({ ...p, tenantId: v }))}>
                <SelectTrigger><SelectValue placeholder="None" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="__none__">None</SelectItem>
                  {tenants?.map(t => (
                    <SelectItem key={t.id} value={t.id.toString()}>{t.firstName} {t.lastName}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Property (optional)</Label>
              <Select value={form.propertyId} onValueChange={v => setForm(p => ({ ...p, propertyId: v }))}>
                <SelectTrigger><SelectValue placeholder="None" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="__none__">None</SelectItem>
                  {properties?.map(p => (
                    <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="body">Message</Label>
            <Textarea id="body" placeholder="Type your message..." rows={4} value={form.body}
              onChange={e => setForm(p => ({ ...p, body: e.target.value }))} />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={loading || !form.subject || !form.body} className="gap-2">
              <Send className="w-4 h-4" />
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function ThreadView({ threadId }: { threadId: number }) {
  const qc = useQueryClient();
  const { data: messages, isLoading } = useListMessages({ threadId });
  const sendMessage = useSendMessage();
  const { toast } = useToast();
  const [reply, setReply] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    sendMessage.mutate({ data: { threadId, body: reply } }, {
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: getListMessagesQueryKey({ threadId }) });
        qc.invalidateQueries({ queryKey: getListMessageThreadsQueryKey() });
        setReply("");
      },
      onError: () => {
        toast({ title: "Error", description: "Failed to send reply.", variant: "destructive" });
      },
    });
  };

  if (isLoading) return <div className="flex-1 flex items-center justify-center"><div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full" /></div>;

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages?.map(msg => (
          <div key={msg.id} className={`flex ${msg.senderName === "Manager" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[75%] rounded-xl px-4 py-2.5 text-sm ${msg.senderName === "Manager" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
              <p className="font-medium text-xs mb-1 opacity-70">{msg.senderName}</p>
              <p>{msg.body}</p>
            </div>
          </div>
        ))}
        {messages?.length === 0 && (
          <div className="text-center text-muted-foreground py-8">No messages yet. Send the first one below.</div>
        )}
      </div>
      <form onSubmit={handleSend} className="border-t p-4 flex gap-2">
        <Textarea
          placeholder="Type a reply..."
          className="resize-none min-h-[44px] max-h-28"
          rows={1}
          value={reply}
          onChange={e => setReply(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(e as any); } }}
        />
        <Button type="submit" size="icon" disabled={sendMessage.isPending || !reply.trim()}>
          <Send className="w-4 h-4" />
        </Button>
      </form>
    </div>
  );
}

export default function Messages() {
  const { data: threads, isLoading } = useListMessageThreads();
  const [search, setSearch] = useState("");
  const [selectedThreadId, setSelectedThreadId] = useState<number | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = threads?.filter(t =>
    !search ||
    t.subject?.toLowerCase().includes(search.toLowerCase()) ||
    t.participantNames?.some(n => n.toLowerCase().includes(search.toLowerCase()))
  );

  const selectedThread = threads?.find(t => t.id === selectedThreadId);

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Messages</h1>
          <p className="text-muted-foreground">Communicate with your tenants.</p>
        </div>
        <Button className="gap-2" onClick={() => setDialogOpen(true)}>
          <Plus className="w-4 h-4" />
          New Message
        </Button>
      </div>

      <div className="bg-card border rounded-xl overflow-hidden flex flex-1 min-h-0 shadow-sm">
        <div className="w-full md:w-1/3 border-r flex flex-col h-full bg-muted/10">
          <div className="p-4 border-b shrink-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search messages..." className="pl-9 bg-background" value={search}
                onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {isLoading ? (
              <div className="p-4 space-y-4">
                {[...Array(5)].map((_, i) => <div key={i} className="h-20 bg-muted/50 rounded animate-pulse" />)}
              </div>
            ) : filtered?.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                <MessageSquare className="w-8 h-8 mx-auto mb-3 opacity-20" />
                <p>No messages yet.</p>
                <Button variant="link" className="mt-2 p-0 h-auto" onClick={() => setDialogOpen(true)}>
                  Start a conversation
                </Button>
              </div>
            ) : (
              <div className="divide-y">
                {filtered?.map(thread => (
                  <div
                    key={thread.id}
                    onClick={() => setSelectedThreadId(thread.id)}
                    className={`p-4 cursor-pointer transition-colors ${selectedThreadId === thread.id ? "bg-primary/10 border-l-2 border-primary" : "hover:bg-muted/30"}`}
                  >
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-medium truncate pr-2">{thread.subject}</h4>
                      <span className="text-xs text-muted-foreground shrink-0">
                        {new Date(thread.lastMessageAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-primary truncate mb-1">
                      {thread.participantNames.join(", ")}
                    </p>
                    <p className="text-sm text-muted-foreground truncate line-clamp-1">
                      {thread.lastMessage || "No messages"}
                    </p>
                    {thread.unreadCount > 0 && (
                      <Badge className="mt-1 text-[10px] px-1.5 py-0">{thread.unreadCount}</Badge>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="hidden md:flex flex-col flex-1 h-full bg-background">
          {selectedThread ? (
            <>
              <div className="px-6 py-4 border-b shrink-0">
                <h3 className="font-semibold">{selectedThread.subject}</h3>
                <p className="text-sm text-muted-foreground">{selectedThread.participantNames.join(", ")}</p>
              </div>
              <div className="flex-1 min-h-0 flex flex-col">
                <ThreadView threadId={selectedThread.id} />
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
              <MessageSquare className="w-16 h-16 mb-4 opacity-20" />
              <h3 className="text-lg font-medium text-foreground">Select a conversation</h3>
              <p>Choose a thread from the list, or start a new one.</p>
            </div>
          )}
        </div>
      </div>

      <NewMessageDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
