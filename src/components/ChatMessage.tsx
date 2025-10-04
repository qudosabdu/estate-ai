
import React from 'react';
import { Card } from '@/components/ui/card';
import { MessageSquare, User } from 'lucide-react';

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  return (
    <div className={`flex items-start space-x-3 ${message.isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
        message.isUser ? 'bg-muted' : 'bg-primary'
      }`}>
        {message.isUser ? (
          <User className="w-4 h-4 text-muted-foreground" />
        ) : (
          <MessageSquare className="w-4 h-4 text-primary-foreground" />
        )}
      </div>
      <Card className={`p-3 max-w-xs md:max-w-md lg:max-w-lg ${
        message.isUser ? 'bg-primary text-primary-foreground' : ''
      }`}>
        <p className="text-sm leading-relaxed">{message.content}</p>
      </Card>
    </div>
  );
};

export default ChatMessage;
