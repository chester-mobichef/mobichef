"use client";

import { Header } from "@/components/Header";
import { MessagingSystem } from "@/components/MessagingSystem";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MessageCircle,
  Users,
  Clock,
  Star,
  Shield
} from "lucide-react";

export default function MessagesPage() {
  // Mock user data - in a real app, this would come from authentication context
  const currentUser = {
    id: "client_001",
    type: "client" as "chef" | "client",
    name: "Sarah Johnson"
  };

  const handleSendMessage = (conversationId: string, content: string, type: string) => {
    console.log("Sending message:", { conversationId, content, type });
    // TODO: Implement real message sending via WebSocket or API
  };

  const handleMarkAsRead = (conversationId: string) => {
    console.log("Marking as read:", conversationId);
    // TODO: Implement mark as read functionality
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-12 bg-mobichef-dark-brown/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <MessageCircle className="h-16 w-16 mobichef-green mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="mobichef-green">Messages</span>
            </h1>
            <p className="text-xl mobichef-tan mb-8">
              Communicate directly with your {currentUser.type === "chef" ? "clients" : "chefs"}
              to plan the perfect dining experience.
            </p>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <MessageCircle className="h-8 w-8 mobichef-green mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Real-time Chat</h3>
                <p className="text-xs text-muted-foreground">Instant messaging</p>
              </div>
              <div className="text-center">
                <Shield className="h-8 w-8 mobichef-green mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Secure & Private</h3>
                <p className="text-xs text-muted-foreground">End-to-end encryption</p>
              </div>
              <div className="text-center">
                <Users className="h-8 w-8 mobichef-green mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Booking Context</h3>
                <p className="text-xs text-muted-foreground">Linked to reservations</p>
              </div>
              <div className="text-center">
                <Clock className="h-8 w-8 mobichef-green mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Online Status</h3>
                <p className="text-xs text-muted-foreground">See who's available</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Messaging Interface */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <MessagingSystem
              currentUserId={currentUser.id}
              userType={currentUser.type}
              conversations={[]} // Will use default mock data
              onSendMessage={handleSendMessage}
              onMarkAsRead={handleMarkAsRead}
            />
          </div>
        </div>
      </section>

      {/* Messaging Tips */}
      <section className="py-12 bg-mobichef-dark-brown/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">
              Messaging <span className="mobichef-green">Best Practices</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {currentUser.type === "chef" ? (
                // Tips for chefs
                <>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Respond Quickly</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="text-sm space-y-2">
                        <li>• Respond to client messages within 2-4 hours</li>
                        <li>• Use the mobile app for instant notifications</li>
                        <li>• Set up auto-responses for common questions</li>
                        <li>• Be proactive about confirming details</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Professional Communication</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="text-sm space-y-2">
                        <li>• Confirm all booking details in writing</li>
                        <li>• Share menu options and dietary accommodations</li>
                        <li>• Provide arrival time and setup requirements</li>
                        <li>• Follow up after the event for feedback</li>
                      </ul>
                    </CardContent>
                  </Card>
                </>
              ) : (
                // Tips for clients
                <>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Clear Communication</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="text-sm space-y-2">
                        <li>• Provide detailed event information upfront</li>
                        <li>• Share dietary restrictions and preferences</li>
                        <li>• Confirm your address and access instructions</li>
                        <li>• Be responsive to chef questions</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Event Planning</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="text-sm space-y-2">
                        <li>• Discuss menu options and preferences</li>
                        <li>• Confirm timing and guest count</li>
                        <li>• Share kitchen setup and equipment details</li>
                        <li>• Ask about cleanup and service style</li>
                      </ul>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>

            <div className="mt-8 bg-mobichef-green/20 p-6 rounded-lg">
              <h3 className="font-semibold mb-4 flex items-center">
                <Shield className="h-5 w-5 mr-2 mobichef-green" />
                Safety & Privacy
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-medium mb-2">Keep it on platform:</h4>
                  <ul className="space-y-1">
                    <li>• All communication through MobiChef</li>
                    <li>• Don't share personal contact info initially</li>
                    <li>• Report inappropriate messages</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Professional boundaries:</h4>
                  <ul className="space-y-1">
                    <li>• Keep conversations event-related</li>
                    <li>• Be respectful and professional</li>
                    <li>• Use video calls for complex planning</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-mobichef-dark-brown border-t border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <MessageCircle className="h-8 w-8 mobichef-green" />
              <span className="text-2xl font-bold mobichef-green">MobiChef Messages</span>
            </div>
            <p className="mobichef-tan">
              Connecting chefs and clients through secure, real-time communication.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
