"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Zap, Volume2, Sparkles, Palette, Users, Lock, TrendingUp, Video, Globe, Crown } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="smallMedium"
      sizing="largeSizeMediumTitles"
      background="blurBottom"
      cardStyle="gradient-bordered"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="TextToVideo"
          navItems={[
            { name: "Features", id: "features" },
            { name: "Pricing", id: "pricing" },
            { name: "Testimonials", id: "testimonials" },
            { name: "FAQ", id: "faq" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Get Started", href: "contact" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCentered
          title="Transform Text Into Engaging Video Content"
          description="Create professional videos with AI-powered voiceovers in minutes. No technical skills needed. Perfect for marketing, education, and social media content."
          background={{ variant: "downward-rays-static" }}
          avatars={[
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/a-professional-headshot-of-a-content-cre-1772960783423-fd1b0589.png", alt: "User 1" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/a-professional-headshot-of-a-video-produ-1772960783846-3c4caf8c.png", alt: "User 2" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/a-professional-headshot-of-a-business-ow-1772960783374-e83e1a35.png", alt: "User 3" }
          ]}
          avatarText="Trusted by 5,000+ creators"
          buttons={[
            { text: "Start Creating", href: "#pricing" },
            { text: "Watch Demo", href: "#features" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureBorderGlow
          title="Powerful Features Built for Creators"
          description="Everything you need to transform your text into stunning video content with professional voiceovers"
          features={[
            { icon: Zap, title: "Lightning Fast Conversion", description: "Convert your text to professional video in seconds with our advanced AI technology" },
            { icon: Volume2, title: "Natural AI Voiceovers", description: "Choose from 100+ natural-sounding voices in 50+ languages for your videos" },
            { icon: Sparkles, title: "Professional Quality Output", description: "Generate videos in up to 4K resolution with automatic styling and formatting" },
            { icon: Palette, title: "Customizable Templates", description: "Pick from our library of professionally designed templates for any industry" },
            { icon: Users, title: "Team Collaboration", description: "Invite team members, share projects, and work together seamlessly" },
            { icon: Lock, title: "Enterprise Security", description: "Your content is protected with bank-level encryption and compliance standards" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="showcase" data-section="showcase">
        <ProductCardThree
          title="Example Videos Created"
          description="See what you can create with TextToVideo. From marketing campaigns to educational content"
          products={[
            { id: "1", name: "Marketing Campaign Video", price: "$0", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/a-sample-video-thumbnail-showing-a-profe-1772960784590-680fa6c0.png", imageAlt: "Professional marketing video example" },
            { id: "2", name: "Educational Tutorial", price: "$0", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/an-educational-video-thumbnail-created-f-1772960785154-36b6ebcc.png", imageAlt: "Educational video example" },
            { id: "3", name: "Social Media Content", price: "$0", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/a-social-media-video-created-from-text-c-1772960785995-1880b199.png", imageAlt: "Social media video example" }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardOne
          title="Simple, Transparent Pricing"
          description="Choose the perfect plan for your content creation needs"
          plans={[
            { id: "starter", badge: "For Creators", badgeIcon: Sparkles, price: "$29/mo", subtitle: "Perfect for getting started", features: ["10 videos per month", "100+ AI voices", "50+ languages", "HD resolution (1080p)", "Basic templates", "Email support"] },
            { id: "professional", badge: "Most Popular", badgeIcon: Zap, price: "$79/mo", subtitle: "Best for growing businesses", features: ["Unlimited videos", "100+ AI voices", "50+ languages", "4K resolution", "Advanced templates", "Custom branding", "Priority support", "API access"] },
            { id: "enterprise", badge: "For Teams", badgeIcon: Crown, price: "Custom", subtitle: "For large organizations", features: ["Unlimited everything", "Dedicated account manager", "Custom AI voice training", "White-label options", "Advanced analytics", "SSO & security", "24/7 support", "Custom integrations"] }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="Trusted by Creators Worldwide"
          description="Join thousands of creators, marketers, and educators using TextToVideo"
          metrics={[
            { id: "1", icon: Users, title: "Active Users", value: "50,000+" },
            { id: "2", icon: Video, title: "Videos Created", value: "2.5M+" },
            { id: "3", icon: Globe, title: "Countries", value: "150+" },
            { id: "4", icon: TrendingUp, title: "Uptime", value: "99.9%" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          title="What Our Users Say"
          description="Real feedback from creators and businesses using TextToVideo"
          testimonials={[
            { id: "1", name: "Sarah Chen", handle: "@sarahcreates", testimonial: "TextToVideo has completely transformed how I create content. What used to take hours now takes minutes. The quality is incredible!", rating: 5, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/a-professional-headshot-of-a-content-cre-1772960783423-fd1b0589.png", imageAlt: "Sarah Chen" },
            { id: "2", name: "Marcus Rodriguez", handle: "@marcusvideo", testimonial: "The AI voiceovers sound so natural, my clients can't believe they're not real voice actors. Worth every penny.", rating: 5, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/a-professional-headshot-of-a-video-produ-1772960783846-3c4caf8c.png", imageAlt: "Marcus Rodriguez" },
            { id: "3", name: "Emily Watson", handle: "@emilywatson", testimonial: "As an educator, this tool has been a game-changer. My students love the videos, and I can create them in a fraction of the time.", rating: 5, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/a-professional-headshot-of-a-business-ow-1772960783374-e83e1a35.png", imageAlt: "Emily Watson" },
            { id: "4", name: "David Park", handle: "@davidpark", testimonial: "The customer support team is amazing and the platform keeps improving. This is the future of content creation.", rating: 5, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/a-professional-headshot-of-a-media-agenc-1772960784185-6cea543b.png", imageAlt: "David Park" }
          ]}
          showRating={true}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Find answers to common questions about TextToVideo and how to get started"
          faqs={[
            { id: "1", title: "How does the text-to-video conversion work?", content: "Simply paste or upload your text, choose a template and AI voice, and our platform automatically converts it into a professional video. Our AI handles layout, visuals, animations, and voiceover generation in seconds." },
            { id: "2", title: "Can I customize the videos after creation?", content: "Absolutely! You can edit every aspect of your video including text, colors, voiceover speed, music, and transitions using our intuitive editor. You have full control over the final output." },
            { id: "3", title: "What languages and voices are supported?", content: "We support 50+ languages with 100+ natural-sounding AI voices. Each voice can be customized for speed, pitch, and emotion to match your brand perfectly." },
            { id: "4", title: "What video resolutions are available?", content: "Our platform supports video creation in HD (1080p) and 4K (2160p) resolution depending on your plan. You can also customize aspect ratios for different platforms like YouTube, TikTok, and Instagram." },
            { id: "5", title: "Can I download and use videos commercially?", content: "Yes! All videos created on TextToVideo are yours to use commercially. You own the rights to your content and can use it for marketing, education, and business purposes." },
            { id: "6", title: "Is there a free trial available?", content: "Yes, we offer a 7-day free trial of our Professional plan. No credit card required. You'll get full access to all features including unlimited videos, 4K resolution, and all AI voices." }
          ]}
          faqsAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="socialproof" data-section="socialproof">
        <SocialProofOne
          title="Trusted by Industry Leaders"
          description="Leading companies and creators use TextToVideo to streamline their content production"
          logos={[
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/a-minimalist-tech-company-logo-represent-1772960784463-3d6328f6.png", alt: "Tech Company" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/a-creative-agency-logo-with-modern-appro-1772960783762-b5889398.png", alt: "Creative Agency" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/a-marketing-or-advertising-platform-logo-1772960783481-44e12a47.png", alt: "Marketing Platform" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/a-video-production-or-media-technology-c-1772960786244-49aecda5.png", alt: "Video Production" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/an-education-or-e-learning-platform-logo-1772960784072-f8c8040f.png", alt: "Education Platform" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/a-content-creation-or-publishing-platfor-1772960784365-a6c2c48e.png", alt: "Publishing Platform" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/an-ai-or-artificial-intelligence-company-1772960783750-071aecdf.png", alt: "AI Company" }
          ]}
          names={[
            "TechFlow",            "InnovateLabs",            "CloudSync",            "CreativeHub",            "MediaPro",            "ContentFlow",            "DesignForce"
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Get Started Today"
          description="Ready to transform your content creation? Start with a free 7-day trial. No credit card required. Join thousands of creators already using TextToVideo to save time and create better content."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "your@email.com", required: true },
            { name: "company", type: "text", placeholder: "Company Name", required: false },
            { name: "phone", type: "tel", placeholder: "+1 (555) 000-0000", required: false }
          ]}
          textarea={{ name: "message", placeholder: "Tell us about your project...", rows: 5, required: false }}
          useInvertedBackground={false}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AeiMDxjAVxHeaTgszF38LWcw5V/a-warm-inviting-workspace-showing-a-pers-1772960784795-e945290c.png"
          imageAlt="Creative team workspace"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Start Free Trial"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Product",              items: [
                { label: "Features", href: "#features" },
                { label: "Pricing", href: "#pricing" },
                { label: "FAQ", href: "#faq" },
                { label: "Updates", href: "#" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#" },
                { label: "Blog", href: "#" },
                { label: "Careers", href: "#" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Policy", href: "#" },
                { label: "Support", href: "#" }
              ]
            }
          ]}
          copyrightText="© 2025 TextToVideo. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}
