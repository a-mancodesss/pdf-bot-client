import { useState, useRef, ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Paperclip, Send, X } from "lucide-react";
import { FileAttachment } from "@/types/chat";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  onSendMessage: (content: string, attachments: FileAttachment[]) => void;
  disabled?: boolean;
}

export const ChatInput = ({ onSendMessage, disabled }: ChatInputProps) => {
  const [message, setMessage] = useState("");
  const [attachments, setAttachments] = useState<FileAttachment[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newAttachments: FileAttachment[] = Array.from(files)
      .filter(file => file.type === 'application/pdf')
      .map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
        type: file.type,
      }));

    setAttachments(prev => [...prev, ...newAttachments]);
  };

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(att => att.id !== id));
  };

  const handleSend = () => {
    if (!message.trim() && attachments.length === 0) return;
    onSendMessage(message, attachments);
    setMessage("");
    setAttachments([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  if (!isMobile && e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    handleSend();
  }
  };

  return (
    <div className="w-full space-y-3">
      {attachments.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {attachments.map((file) => (
            <div
              key={file.id}
              className="group flex items-center gap-2 rounded-lg bg-glass backdrop-blur-xl border border-glass-border-strong px-3 py-2 text-sm"
            >
              <span className="max-w-[200px] truncate text-foreground/90">{file.name}</span>
              <button
                onClick={() => removeAttachment(file.id)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="relative flex flex-col items-end">


        <Textarea
        name="input"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="What is ..."
          disabled={disabled}
          className={
            cn(
            "min-h-[48px] max-h-[200px] resize-none ",
            "bg-none border-0 focus:ring-0",
            "text-foreground placeholder:text-muted-foreground/50 text-lg",
            "focus:outline-none focus:ring-0 focus-visible:ring-transparent ",
            "transition-all"
          )}
          rows={2}
        />
        <div className="bottom flex justify-between w-full">
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          multiple
          className="hidden"
          onChange={handleFileSelect}
        />
        
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled}
          className="shrink-0 h-12 w-12 rounded-xl bg-glass backdrop-blur-xl hover:bg-glass/80 border border-glass-border-strong transition-all hover:border-glass-border-strong/50"
        >
          <Paperclip className="h-5 w-5 text-foreground/80" />
        </Button>
        <Button
          onClick={handleSend}
          disabled={disabled || (!message.trim() && attachments.length === 0)}
          size="icon"
          className="shrink-0 h-12 w-12 rounded-xl bg-foreground text-background hover:bg-foreground/90 transition-all duration-300 hover:scale-105 disabled:opacity-50"
        >
          <Send className="h-5 w-5" />
        </Button>
        </div>
      </div>
    </div>
  );
};
