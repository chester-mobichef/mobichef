"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  Code,
  FileText,
  Copy,
  CheckCircle,
  ExternalLink
} from "lucide-react";

export function WordPressExport() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, type: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(type);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const wordpressCSS = `
/* MobiChef WordPress Theme Styles */
:root {
  --mobichef-green: #5ca736;
  --mobichef-tan: #af9d87;
  --mobichef-brown: #623926;
  --mobichef-dark-brown: #2d2117;
  --mobichef-dark: #040404;
}

.mobichef-hero {
  background: linear-gradient(rgba(4, 4, 4, 0.8), rgba(4, 4, 4, 0.8)),
              url('hero-bg.jpg') center/cover;
  padding: 80px 0;
  color: white;
  text-align: center;
}

.mobichef-hero h1 {
  font-size: 4rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
}

.mobichef-hero .highlight {
  color: var(--mobichef-green);
}

.mobichef-btn-primary {
  background-color: var(--mobichef-green);
  color: white;
  padding: 12px 32px;
  border-radius: 8px;
  text-decoration: none;
  display: inline-block;
  font-weight: 600;
  transition: all 0.3s;
}

.mobichef-btn-primary:hover {
  background-color: #4a8a2a;
  transform: translateY(-2px);
}

.mobichef-features {
  background-color: rgba(45, 33, 23, 0.2);
  padding: 80px 0;
}

.mobichef-feature-card {
  background-color: var(--mobichef-dark-brown);
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  margin-bottom: 2rem;
}

.mobichef-feature-icon {
  width: 64px;
  height: 64px;
  background-color: rgba(92, 167, 54, 0.2);
  border-radius: 50%;
  margin: 0 auto 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mobichef-chef-card {
  background-color: var(--mobichef-brown);
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 2rem;
}

.mobichef-chef-header {
  height: 200px;
  background: linear-gradient(45deg, var(--mobichef-brown), var(--mobichef-dark-brown));
  position: relative;
}

.mobichef-chef-avatar {
  position: absolute;
  bottom: -24px;
  left: 24px;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 4px solid var(--mobichef-dark);
}
`;

  const wordpressHTML = `
<!-- MobiChef Hero Section -->
<section class="mobichef-hero">
  <div class="container">
    <h1>Turn Your Passion <span class="highlight">Into Profit</span></h1>
    <p>Join the MobiChef community as a talented chef or find the perfect chef for your next dining experience.</p>
    <a href="#signup" class="mobichef-btn-primary">Become a Chef</a>
    <a href="#book" class="mobichef-btn-primary" style="margin-left: 1rem;">Book a Chef</a>
  </div>
</section>

<!-- MobiChef Features Section -->
<section class="mobichef-features">
  <div class="container">
    <h2 style="text-align: center; color: white; margin-bottom: 3rem;">
      Why Join <span style="color: var(--mobichef-green);">MobiChef</span>
    </h2>
    <div class="row">
      <div class="col-md-3">
        <div class="mobichef-feature-card">
          <div class="mobichef-feature-icon">👥</div>
          <h3>Build Your Network</h3>
          <p>Connect with other chefs and grow your professional network.</p>
        </div>
      </div>
      <div class="col-md-3">
        <div class="mobichef-feature-card">
          <div class="mobichef-feature-icon">🏆</div>
          <h3>Showcase Skills</h3>
          <p>Create stunning chef profiles with photo galleries and bios.</p>
        </div>
      </div>
      <div class="col-md-3">
        <div class="mobichef-feature-card">
          <div class="mobichef-feature-icon">💳</div>
          <h3>Secure Payments</h3>
          <p>Get paid securely with our integrated Stripe payment system.</p>
        </div>
      </div>
      <div class="col-md-3">
        <div class="mobichef-feature-card">
          <div class="mobichef-feature-icon">🛡️</div>
          <h3>Trusted Platform</h3>
          <p>All chefs are vetted and clients are verified for safety.</p>
        </div>
      </div>
    </div>
  </div>
</section>
`;

  const wordpressPHP = `
<?php
/**
 * Template Name: MobiChef Landing Page
 */

get_header(); ?>

<style>
${wordpressCSS}
</style>

<div class="mobichef-page">
  <?php echo do_shortcode('[mobichef_hero]'); ?>
  <?php echo do_shortcode('[mobichef_features]'); ?>
  <?php echo do_shortcode('[mobichef_chef_listings]'); ?>
</div>

<?php get_footer(); ?>

<?php
// MobiChef Shortcodes
function mobichef_hero_shortcode() {
    return '
    <section class="mobichef-hero">
        <div class="container">
            <h1>Turn Your Passion <span class="highlight">Into Profit</span></h1>
            <p>Join the MobiChef community as a talented chef or find the perfect chef.</p>
            <a href="' . site_url('/become-chef') . '" class="mobichef-btn-primary">Become a Chef</a>
            <a href="' . site_url('/book-chef') . '" class="mobichef-btn-primary">Book a Chef</a>
        </div>
    </section>';
}
add_shortcode('mobichef_hero', 'mobichef_hero_shortcode');

function mobichef_chef_form_shortcode() {
    return '
    <form class="mobichef-chef-form" method="post" enctype="multipart/form-data">
        <h3>Become a MobiChef</h3>
        <input type="text" name="chef_name" placeholder="Full Name" required>
        <input type="email" name="chef_email" placeholder="Email" required>
        <input type="tel" name="chef_phone" placeholder="Phone" required>
        <textarea name="chef_bio" placeholder="Tell us about your culinary experience"></textarea>
        <input type="number" name="chef_rate" placeholder="Hourly Rate ($)" required>
        <input type="file" name="chef_photo" accept="image/*">
        <button type="submit" class="mobichef-btn-primary">Create Profile</button>
    </form>';
}
add_shortcode('mobichef_chef_form', 'mobichef_chef_form_shortcode');
?>
`;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Code className="h-5 w-5 mr-2 mobichef-green" />
            WordPress Integration
          </CardTitle>
          <CardDescription>
            Export MobiChef components for WordPress themes and plugins
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">

          {/* CSS Export */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">WordPress CSS Styles</h4>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(wordpressCSS, 'css')}
              >
                {copiedCode === 'css' ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                Copy CSS
              </Button>
            </div>
            <div className="bg-mobichef-dark-brown/20 p-4 rounded-lg">
              <pre className="text-sm overflow-x-auto">
                <code>{wordpressCSS.substring(0, 200)}...</code>
              </pre>
            </div>
          </div>

          {/* HTML Export */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">WordPress HTML Template</h4>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(wordpressHTML, 'html')}
              >
                {copiedCode === 'html' ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                Copy HTML
              </Button>
            </div>
            <div className="bg-mobichef-dark-brown/20 p-4 rounded-lg">
              <pre className="text-sm overflow-x-auto">
                <code>{wordpressHTML.substring(0, 200)}...</code>
              </pre>
            </div>
          </div>

          {/* PHP Export */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">WordPress PHP Functions</h4>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(wordpressPHP, 'php')}
              >
                {copiedCode === 'php' ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                Copy PHP
              </Button>
            </div>
            <div className="bg-mobichef-dark-brown/20 p-4 rounded-lg">
              <pre className="text-sm overflow-x-auto">
                <code>{wordpressPHP.substring(0, 200)}...</code>
              </pre>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-mobichef-green/20 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">WordPress Installation Instructions:</h4>
            <ol className="list-decimal list-inside space-y-1 text-sm">
              <li>Copy the CSS to your theme's style.css file</li>
              <li>Add the PHP functions to your theme's functions.php</li>
              <li>Create a new page template using the HTML structure</li>
              <li>Use shortcodes [mobichef_hero] and [mobichef_chef_form] in pages</li>
              <li>Install Contact Form 7 or Gravity Forms for advanced forms</li>
            </ol>
          </div>
        </CardContent>
      </Card>

      {/* WordPress Plugins */}
      <Card>
        <CardHeader>
          <CardTitle>Recommended WordPress Plugins</CardTitle>
          <CardDescription>
            Enhance MobiChef functionality with these WordPress plugins
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Badge variant="secondary">Forms & Payments</Badge>
              <ul className="text-sm space-y-1">
                <li>• WooCommerce for payments</li>
                <li>• Gravity Forms for chef registration</li>
                <li>• WP User Frontend for profile management</li>
                <li>• Stripe for WooCommerce</li>
              </ul>
            </div>
            <div className="space-y-2">
              <Badge variant="secondary">Features & Design</Badge>
              <ul className="text-sm space-y-1">
                <li>• Custom Post Type UI for chef profiles</li>
                <li>• Advanced Custom Fields (ACF)</li>
                <li>• WP User Frontend Pro</li>
                <li>• Elementor for page building</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
