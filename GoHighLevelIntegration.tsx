"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Zap,
  Users,
  Mail,
  Calendar,
  DollarSign,
  Settings,
  Copy,
  CheckCircle,
  ExternalLink,
  Phone
} from "lucide-react";

interface GoHighLevelConfig {
  apiKey: string;
  locationId: string;
  webhookUrl: string;
  pipelineId: string;
}

export function GoHighLevelIntegration() {
  const [config, setConfig] = useState<GoHighLevelConfig>({
    apiKey: "",
    locationId: "",
    webhookUrl: "",
    pipelineId: ""
  });

  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, type: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(type);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // GoHighLevel webhook integration code
  const webhookIntegration = `
// GoHighLevel Webhook Integration for MobiChef
export const sendToGoHighLevel = async (leadData) => {
  const webhookUrl = "${config.webhookUrl || 'YOUR_GHL_WEBHOOK_URL'}";

  const payload = {
    contact: {
      firstName: leadData.firstName,
      lastName: leadData.lastName,
      email: leadData.email,
      phone: leadData.phone,
      source: "MobiChef Platform",
      tags: leadData.userType === 'chef' ? ['chef', 'culinary-professional'] : ['client', 'food-lover'],
      customFields: {
        user_type: leadData.userType,
        experience: leadData.experience || '',
        specialties: leadData.specialties?.join(', ') || '',
        hourly_rate: leadData.pricing || '',
        city: leadData.city || '',
        state: leadData.state || ''
      }
    },
    opportunity: {
      pipelineId: "${config.pipelineId || 'YOUR_PIPELINE_ID'}",
      stageId: "initial-contact",
      name: \`\${leadData.firstName} \${leadData.lastName} - \${leadData.userType === 'chef' ? 'Chef' : 'Client'} Lead\`,
      monetaryValue: leadData.userType === 'chef' ? (parseFloat(leadData.pricing) * 40) : 500
    }
  };

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ${config.apiKey || 'YOUR_API_KEY'}'
      },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      console.log('Lead sent to GoHighLevel successfully');
      return await response.json();
    } else {
      throw new Error('Failed to send lead to GoHighLevel');
    }
  } catch (error) {
    console.error('GoHighLevel integration error:', error);
    throw error;
  }
};

// Usage in chef registration form
const handleChefRegistration = async (formData) => {
  try {
    // Send to GoHighLevel
    await sendToGoHighLevel({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      userType: 'chef',
      experience: formData.experience,
      specialties: formData.specialties,
      pricing: formData.pricing,
      city: formData.city,
      state: formData.state
    });

    // Continue with your normal registration flow
    console.log('Chef registered and added to CRM');
  } catch (error) {
    console.error('Registration error:', error);
  }
};
`;

  const automationSequences = `
// GoHighLevel Automation Sequences for MobiChef

// 1. Chef Onboarding Sequence
const chefOnboardingSequence = {
  trigger: "chef_registration",
  steps: [
    {
      type: "email",
      delay: 0,
      template: "chef_welcome_email",
      subject: "Welcome to MobiChef! Let's get you started"
    },
    {
      type: "sms",
      delay: "1 hour",
      message: "Hi {{first_name}}! Thanks for joining MobiChef. Complete your profile to start getting bookings: {{profile_link}}"
    },
    {
      type: "email",
      delay: "3 days",
      template: "chef_profile_tips",
      subject: "5 tips to make your chef profile stand out"
    },
    {
      type: "email",
      delay: "7 days",
      template: "chef_first_booking_tips",
      subject: "How to get your first MobiChef booking"
    }
  ]
};

// 2. Client Nurture Sequence
const clientNurtureSequence = {
  trigger: "client_registration",
  steps: [
    {
      type: "email",
      delay: 0,
      template: "client_welcome_email",
      subject: "Welcome to MobiChef! Discover amazing chefs"
    },
    {
      type: "email",
      delay: "2 days",
      template: "featured_chefs",
      subject: "Meet our top-rated chefs in {{city}}"
    },
    {
      type: "email",
      delay: "1 week",
      template: "booking_discount",
      subject: "Special offer: 15% off your first chef booking"
    }
  ]
};

// 3. Booking Follow-up Sequence
const bookingFollowUpSequence = {
  trigger: "booking_completed",
  steps: [
    {
      type: "email",
      delay: "1 day",
      template: "booking_thank_you",
      subject: "How was your MobiChef experience?"
    },
    {
      type: "email",
      delay: "1 week",
      template: "review_request",
      subject: "Share your chef experience with others"
    },
    {
      type: "email",
      delay: "1 month",
      template: "rebook_invitation",
      subject: "Ready for another amazing dining experience?"
    }
  ]
};
`;

  const ghlFormEmbeds = `
<!-- GoHighLevel Form Embeds for MobiChef -->

<!-- Chef Registration Form -->
<div class="mobichef-ghl-form">
  <iframe
    src="https://link.msgsndr.com/form/YOUR_CHEF_FORM_ID"
    width="100%"
    height="600"
    frameborder="0">
  </iframe>
</div>

<!-- Client Booking Form -->
<div class="mobichef-ghl-form">
  <iframe
    src="https://link.msgsndr.com/form/YOUR_CLIENT_FORM_ID"
    width="100%"
    height="500"
    frameborder="0">
  </iframe>
</div>

<!-- Contact Form -->
<div class="mobichef-ghl-form">
  <iframe
    src="https://link.msgsndr.com/form/YOUR_CONTACT_FORM_ID"
    width="100%"
    height="400"
    frameborder="0">
  </iframe>
</div>

<style>
.mobichef-ghl-form {
  background: var(--mobichef-dark-brown);
  padding: 2rem;
  border-radius: 12px;
  margin: 2rem 0;
}

.mobichef-ghl-form iframe {
  border-radius: 8px;
}
</style>
`;

  const handleConfigChange = (field: keyof GoHighLevelConfig, value: string) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Zap className="h-5 w-5 mr-2 mobichef-green" />
            GoHighLevel Configuration
          </CardTitle>
          <CardDescription>
            Configure your GoHighLevel integration for lead management and automation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">API Key</label>
              <Input
                value={config.apiKey}
                onChange={(e) => handleConfigChange('apiKey', e.target.value)}
                placeholder="ghl_api_key_here"
                type="password"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Location ID</label>
              <Input
                value={config.locationId}
                onChange={(e) => handleConfigChange('locationId', e.target.value)}
                placeholder="your_location_id"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Webhook URL</label>
              <Input
                value={config.webhookUrl}
                onChange={(e) => handleConfigChange('webhookUrl', e.target.value)}
                placeholder="https://services.leadconnectorhq.com/hooks/..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Pipeline ID</label>
              <Input
                value={config.pipelineId}
                onChange={(e) => handleConfigChange('pipelineId', e.target.value)}
                placeholder="your_pipeline_id"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Integration Features */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Users className="h-5 w-5 mr-2 mobichef-green" />
              Lead Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-2">
              <li>• Automatic contact creation</li>
              <li>• Chef vs Client tagging</li>
              <li>• Custom field mapping</li>
              <li>• Pipeline assignment</li>
              <li>• Lead scoring</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Mail className="h-5 w-5 mr-2 mobichef-green" />
              Email Automation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-2">
              <li>• Welcome sequences</li>
              <li>• Onboarding flows</li>
              <li>• Booking reminders</li>
              <li>• Follow-up campaigns</li>
              <li>• Review requests</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Phone className="h-5 w-5 mr-2 mobichef-green" />
              SMS Marketing
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-2">
              <li>• Instant notifications</li>
              <li>• Booking confirmations</li>
              <li>• Chef availability alerts</li>
              <li>• Promotional campaigns</li>
              <li>• Two-way messaging</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Code Exports */}
      <Card>
        <CardHeader>
          <CardTitle>Integration Code</CardTitle>
          <CardDescription>
            Copy and paste these code snippets to integrate with GoHighLevel
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">

          {/* Webhook Integration */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">Webhook Integration</h4>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(webhookIntegration, 'webhook')}
              >
                {copiedCode === 'webhook' ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                Copy Code
              </Button>
            </div>
            <div className="bg-mobichef-dark-brown/20 p-4 rounded-lg">
              <pre className="text-sm overflow-x-auto">
                <code>{webhookIntegration.substring(0, 300)}...</code>
              </pre>
            </div>
          </div>

          {/* Automation Sequences */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">Automation Sequences</h4>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(automationSequences, 'automation')}
              >
                {copiedCode === 'automation' ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                Copy Code
              </Button>
            </div>
            <div className="bg-mobichef-dark-brown/20 p-4 rounded-lg">
              <pre className="text-sm overflow-x-auto">
                <code>{automationSequences.substring(0, 300)}...</code>
              </pre>
            </div>
          </div>

          {/* Form Embeds */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">GoHighLevel Form Embeds</h4>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(ghlFormEmbeds, 'forms')}
              >
                {copiedCode === 'forms' ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                Copy HTML
              </Button>
            </div>
            <div className="bg-mobichef-dark-brown/20 p-4 rounded-lg">
              <pre className="text-sm overflow-x-auto">
                <code>{ghlFormEmbeds.substring(0, 300)}...</code>
              </pre>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Setup Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>GoHighLevel Setup Instructions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-mobichef-green/20 p-4 rounded-lg">
            <h4 className="font-semibold mb-3">Step-by-Step Setup:</h4>
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li>Log into your GoHighLevel account</li>
              <li>Navigate to Settings → Integrations → API</li>
              <li>Generate a new API key and copy it to the configuration above</li>
              <li>Create custom fields for chef data (experience, specialties, hourly_rate)</li>
              <li>Set up pipelines for "Chef Leads" and "Client Leads"</li>
              <li>Create automation workflows using the sequences provided</li>
              <li>Configure webhooks in Settings → Webhooks</li>
              <li>Test the integration with sample data</li>
            </ol>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Badge variant="secondary">Custom Fields to Create</Badge>
              <ul className="text-sm space-y-1">
                <li>• user_type (Chef/Client)</li>
                <li>• experience (Text)</li>
                <li>• specialties (Text)</li>
                <li>• hourly_rate (Number)</li>
                <li>• city (Text)</li>
                <li>• state (Text)</li>
              </ul>
            </div>
            <div className="space-y-2">
              <Badge variant="secondary">Tags to Create</Badge>
              <ul className="text-sm space-y-1">
                <li>• chef</li>
                <li>• client</li>
                <li>• culinary-professional</li>
                <li>• food-lover</li>
                <li>• active-booking</li>
                <li>• completed-booking</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
