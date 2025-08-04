"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  MessageCircle,
  Send,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  Image,
  Smile,
  Clock,
  CheckCheck,
  Star,
  Calendar,
  MapPin,
  DollarSign
} from "lucide-react";
import { formatDistance } from "date-fns";

interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  type: "text" | "image" | "file" | "system";
  timestamp: string;
  read: boolean;
  edited?: boolean;
  bookingId?: string;
}

interface Conversation {
  id: string;
  participants: {
    chef: {
      id: string;
      name: string;
      avatar: string;
      isOnline: boolean;
      lastSeen?: string;
    };
    client: {
      id: string;
      name: string;
      avatar: string;
      isOnline: boolean;
      lastSeen?: string;
    };
  };
  lastMessage: Message;
  unreadCount: number;
  bookingId?: string;
  bookingDetails?: {
    date: string;
    time: string;
    guests: number;
    amount: number;
    status: string;
  };
}

interface MessagingSystemProps {
  currentUserId: string;
  userType: "chef" | "client";
  conversations: Conversation[];
  onSendMessage?: (conversationId: string, content: string, type: string) => void;
  onMarkAsRead?: (conversationId: string) => void;
}

// Mock data for demonstration
const mockConversations: Conversation[] = [
  {
    id: "conv_001",
    participants: {
      chef: {
        id: "chef_001",
        name: "Chef Maria Rodriguez",
        avatar: "https://api.dicebear.com/7.x/personas/svg?seed=maria",
        isOnline: true
      },
      client: {
        id: "client_001",
        name: "Sarah Johnson",
        avatar: "https://api.dicebear.com/7.x/personas/svg?seed=sarah",
        isOnline: false,
        lastSeen: "2025-01-15T10:30:00Z"
      }
    },
    lastMessage: {
      id: "msg_005",
      senderId: "chef_001",
      receiverId: "client_001",
      content: "Perfect! I'll arrive 30 minutes early to set up. Do you have any specific dietary preferences I should know about?",
      type: "text",
      timestamp: "2025-01-15T11:45:00Z",
      read: false
    },
    unreadCount: 2,
    bookingId: "booking_001",
    bookingDetails: {
      date: "2025-01-20",
      time: "18:00",
      guests: 6,
      amount: 450,
      status: "confirmed"
    }
  },
  {
    id: "conv_002",
    participants: {
      chef: {
        id: "chef_002",
        name: "Chef David Chen",
        avatar: "https://api.dicebear.com/7.x/personas/svg?seed=david",
        isOnline: false,
        lastSeen: "2025-01-15T09:15:00Z"
      },
      client: {
        id: "client_002",
        name: "Michael Wilson",
        avatar: "https://api.dicebear.com/7.x/personas/svg?seed=michael",
        isOnline: true
      }
    },
    lastMessage: {
      id: "msg_010",
      senderId: "client_002",
      receiverId: "chef_002",
      content: "Thank you for the amazing dinner last night! The sushi was incredible.",
      type: "text",
      timestamp: "2025-01-14T20:30:00Z",
      read: true
    },
    unreadCount: 0,
    bookingId: "booking_002",
    bookingDetails: {
      date: "2025-01-13",
      time: "19:30",
      guests: 4,
      amount: 320,
      status: "completed"
    }
  }
];

const mockMessages: Record<string, Message[]> = {
  conv_001: [
    {
      id: "msg_001",
      senderId: "client_001",
      receiverId: "chef_001",
      content: "Hi Chef Maria! I'm excited about our upcoming dinner party. Could you tell me more about the menu you have planned?",
      type: "text",
      timestamp: "2025-01-15T10:00:00Z",
      read: true
    },
    {
      id: "msg_002",
      senderId: "chef_001",
      receiverId: "client_001",
      content: "Hello Sarah! I'm excited too! I've planned a 4-course Mexican fusion menu featuring my signature mole poblano, ceviche, and churros for dessert. Would you like me to send you the full menu details?",
      type: "text",
      timestamp: "2025-01-15T10:15:00Z",
      read: true
    },
    {
      id: "msg_003",
      senderId: "client_001",
      receiverId: "chef_001",
      content: "That sounds absolutely perfect! Yes, please send the full menu. Also, what time should I expect you to arrive?",
      type: "text",
      timestamp: "2025-01-15T10:30:00Z",
      read: true
    },
    {
      id: "msg_004",
      senderId: "chef_001",
      receiverId: "client_001",
      content: "I'll plan to arrive at 5:30 PM to start preparation for your 7:00 PM dinner service. This gives me plenty of time to prepare everything fresh.",
      type: "text",
      timestamp: "2025-01-15T11:00:00Z",
      read: true
    },
    {
      id: "msg_005",
      senderId: "chef_001",
      receiverId: "client_001",
      content: "Perfect! I'll arrive 30 minutes early to set up. Do you have any specific dietary preferences I should know about?",
      type: "text",
      timestamp: "2025-01-15T11:45:00Z",
      read: false
    }
  ]
};

const ConversationList = ({
  conversations,
  selectedConversation,
  onSelectConversation,
  currentUserId,
  userType
}: {
  conversations: Conversation[];
  selectedConversation: string | null;
  onSelectConversation: (id: string) => void;
  currentUserId: string;
  userType: "chef" | "client";
}) => {
  return (
    <div className="space-y-2">
      {conversations.map((conversation) => {
        const otherParticipant = userType === "chef"
          ? conversation.participants.client
          : conversation.participants.chef;

        return (
          <div
            key={conversation.id}
            onClick={() => onSelectConversation(conversation.id)}
            className={`p-4 border border-border rounded-lg cursor-pointer transition-colors hover:bg-muted ${
              selectedConversation === conversation.id ? "bg-muted" : ""
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className="relative">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={otherParticipant.avatar} />
                  <AvatarFallback>{otherParticipant.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                {otherParticipant.isOnline && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-background rounded-full" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold truncate">{otherParticipant.name}</h4>
                  <div className="flex items-center space-x-2">
                    {conversation.unreadCount > 0 && (
                      <Badge className="bg-mobichef-green text-xs">
                        {conversation.unreadCount}
                      </Badge>
                    )}
                    <span className="text-xs text-muted-foreground">
                      {formatDistance(new Date(conversation.lastMessage.timestamp), new Date(), { addSuffix: true })}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground truncate">
                  {conversation.lastMessage.content}
                </p>

                {conversation.bookingDetails && (
                  <div className="flex items-center space-x-2 mt-2">
                    <Badge variant="outline" className="text-xs">
                      <Calendar className="h-3 w-3 mr-1" />
                      {conversation.bookingDetails.date}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      <DollarSign className="h-3 w-3 mr-1" />
                      ${conversation.bookingDetails.amount}
                    </Badge>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const MessageBubble = ({ message, isOwn, senderName }: {
  message: Message;
  isOwn: boolean;
  senderName: string;
}) => {
  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"} mb-4`}>
      <div className={`max-w-[70%] ${isOwn ? "order-2" : "order-1"}`}>
        {!isOwn && (
          <p className="text-xs text-muted-foreground mb-1 px-3">{senderName}</p>
        )}
        <div className={`px-4 py-2 rounded-lg ${
          isOwn
            ? "bg-mobichef-green text-white"
            : "bg-muted text-foreground"
        }`}>
          <p className="text-sm">{message.content}</p>
          <div className={`flex items-center justify-end space-x-1 mt-1 ${
            isOwn ? "text-white/70" : "text-muted-foreground"
          }`}>
            <span className="text-xs">
              {new Date(message.timestamp).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
            {isOwn && (
              <CheckCheck className={`h-3 w-3 ${message.read ? "text-blue-300" : "text-white/50"}`} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ChatArea = ({
  conversation,
  messages,
  currentUserId,
  userType,
  onSendMessage
}: {
  conversation: Conversation;
  messages: Message[];
  currentUserId: string;
  userType: "chef" | "client";
  onSendMessage: (content: string) => void;
}) => {
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const otherParticipant = userType === "chef"
    ? conversation.participants.client
    : conversation.participants.chef;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (newMessage.trim()) {
      onSendMessage(newMessage);
      setNewMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Avatar className="w-10 h-10">
                <AvatarImage src={otherParticipant.avatar} />
                <AvatarFallback>{otherParticipant.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              {otherParticipant.isOnline && (
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
              )}
            </div>
            <div>
              <h3 className="font-semibold">{otherParticipant.name}</h3>
              <p className="text-sm text-muted-foreground">
                {otherParticipant.isOnline
                  ? "Online"
                  : `Last seen ${formatDistance(new Date(otherParticipant.lastSeen || ""), new Date(), { addSuffix: true })}`
                }
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Phone className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm">
              <Video className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Booking Info */}
        {conversation.bookingDetails && (
          <div className="bg-muted p-3 rounded-lg mt-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1 text-muted-foreground" />
                  {conversation.bookingDetails.date} at {conversation.bookingDetails.time}
                </div>
                <div className="flex items-center">
                  <DollarSign className="h-4 w-4 mr-1 text-muted-foreground" />
                  ${conversation.bookingDetails.amount}
                </div>
              </div>
              <Badge className={
                conversation.bookingDetails.status === "confirmed" ? "bg-mobichef-green" :
                conversation.bookingDetails.status === "completed" ? "bg-blue-500" :
                "bg-orange-500"
              }>
                {conversation.bookingDetails.status}
              </Badge>
            </div>
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            isOwn={message.senderId === currentUserId}
            senderName={message.senderId === currentUserId ? "You" : otherParticipant.name}
          />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="border-t border-border p-4">
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Paperclip className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm">
            <Image className="h-4 w-4" />
          </Button>
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className="flex-1"
          />
          <Button variant="outline" size="sm">
            <Smile className="h-4 w-4" />
          </Button>
          <Button
            onClick={handleSend}
            disabled={!newMessage.trim()}
            className="bg-mobichef-green hover:bg-mobichef-green/90"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export function MessagingSystem({
  currentUserId = "client_001",
  userType = "client",
  conversations = mockConversations,
  onSendMessage,
  onMarkAsRead
}: MessagingSystemProps) {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(
    conversations.length > 0 ? conversations[0].id : null
  );
  const [messages, setMessages] = useState<Record<string, Message[]>>(mockMessages);

  const handleSelectConversation = (conversationId: string) => {
    setSelectedConversation(conversationId);
    if (onMarkAsRead) {
      onMarkAsRead(conversationId);
    }
  };

  const handleSendMessage = (content: string) => {
    if (!selectedConversation) return;

    const newMessage: Message = {
      id: `msg_${Date.now()}`,
      senderId: currentUserId,
      receiverId: selectedConversation === "conv_001" ? "chef_001" : "chef_002",
      content,
      type: "text",
      timestamp: new Date().toISOString(),
      read: false
    };

    setMessages(prev => ({
      ...prev,
      [selectedConversation]: [...(prev[selectedConversation] || []), newMessage]
    }));

    if (onSendMessage) {
      onSendMessage(selectedConversation, content, "text");
    }
  };

  const selectedConversationData = conversations.find(c => c.id === selectedConversation);
  const conversationMessages = selectedConversation ? messages[selectedConversation] || [] : [];

  return (
    <div className="h-[600px] border border-border rounded-lg overflow-hidden">
      <div className="grid md:grid-cols-3 h-full">
        {/* Conversations List */}
        <div className="border-r border-border overflow-y-auto">
          <div className="p-4 border-b border-border">
            <h2 className="font-semibold flex items-center">
              <MessageCircle className="h-5 w-5 mr-2 mobichef-green" />
              Messages
            </h2>
          </div>
          <div className="p-4">
            <ConversationList
              conversations={conversations}
              selectedConversation={selectedConversation}
              onSelectConversation={handleSelectConversation}
              currentUserId={currentUserId}
              userType={userType}
            />
          </div>
        </div>

        {/* Chat Area */}
        <div className="md:col-span-2">
          {selectedConversationData ? (
            <ChatArea
              conversation={selectedConversationData}
              messages={conversationMessages}
              currentUserId={currentUserId}
              userType={userType}
              onSendMessage={handleSendMessage}
            />
          ) : (
            <div className="h-full flex items-center justify-center text-center">
              <div>
                <MessageCircle className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">Select a conversation</h3>
                <p className="text-muted-foreground">
                  Choose a conversation to start messaging
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
