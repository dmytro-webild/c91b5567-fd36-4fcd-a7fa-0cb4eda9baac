import HeroGlassCube from "@/components/sections/hero/HeroGlassCube";
import ServicesGlassFacets from "@/components/sections/features/ServicesGlassFacets";
import PricingGlassColumns from "@/components/sections/pricing/PricingGlassColumns";
import TestimonialGlassQuotes from "@/components/sections/testimonial/TestimonialGlassQuotes";
import FaqCrossAccordion from "@/components/sections/faq/FaqCrossAccordion";
import ContactGlassForm from "@/components/sections/contact/ContactGlassForm";
import FacetGlowBackdrop from "@/components/kit/FacetGlowBackdrop";
import LoaderGlowRise from "@/components/loaders/LoaderGlowRise";

export default function HomePage() {
  return (
    <>
      <FacetGlowBackdrop

      />

      <LoaderGlowRise
        wordmark={[
          "KAYONGO BEATZ"
        ]}
        introDelay={1.3}
      />

      <div id="home" data-webild-section="HeroGlassCube" data-webild-section-id="HeroGlassCube-1" data-section="home">
        <HeroGlassCube
          titleLines={[
            {
              text: "High Quality beats"
            },
            {
              text: "for producers"
            }
          ]}
          primaryButton={{
            text: "Explore Beats",
            href: "#services"
          }}
          tag="Premium Beats"
          statement="Cinematic audio for visionary artists."
          label="Kayongo Beatz"
          description="Exclusive instrumental tracks crafted for recording artists and video creators."
          shape="ring"
          introDelay={1.3}
        />
      </div>

      <div id="services" data-webild-section="ServicesGlassFacets" data-webild-section-id="ServicesGlassFacets-1" data-section="services">
        <ServicesGlassFacets
          tag="NEW RELEASES"
          title="Curated Sound Design"
          description="Discover fresh, high-demand beats added daily to our collection."
          items={[
            {
              title: "Midnight City",
              description: "Dark trap, 140 BPM, Key: F Minor",
              imageSrc: "https://img.b2bpic.net/free-photo/laptop-screen-showing-interface-music-program-working-with-sound_169016-21013.jpg",
              imageAlt: "Laptop screen showing the interface of a music program working with sound",
              href: "#pricing",
              linkText: "Explore License"
            },
            {
              title: "Golden Hour",
              description: "Lo-fi soulful, 90 BPM, Key: C# Major",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-music-production-set-midi-mixer-control-piano-keyboard-tablet-laptop-black-dj-headphones-with-leather-earpad_346278-202.jpg",
              imageAlt: "Top view of music production set midi mixer control, piano keyboard, tablet, laptop and black dj headphones with leather earpad",
              href: "#pricing",
              linkText: "Explore License"
            },
            {
              title: "Neon Pulse",
              description: "Hyperpop, 160 BPM, Key: A Minor",
              imageSrc: "https://img.b2bpic.net/free-photo/electronic-musical-instrument-audio-mixer-sound-equalizer-analog-modular-synthesizer_1381-4.jpg",
              imageAlt: "Electronic musical instrument or audio mixer or sound equalizer (analog modular synthesizer)",
              href: "#pricing",
              linkText: "Explore License"
            },
            {
              title: "Deep Ocean",
              description: "Ambient drift, 85 BPM, Key: Eb Minor",
              imageSrc: "https://img.b2bpic.net/free-photo/cozy-loft-style-illuminated-apartment-with-modern-home-office_482257-126413.jpg",
              imageAlt: "Cozy loft style illuminated apartment with a modern home office",
              href: "#pricing",
              linkText: "Explore License"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingGlassColumns" data-webild-section-id="PricingGlassColumns-1" data-section="pricing">
        <PricingGlassColumns
          tag="LICENSING OPTIONS"
          title="Transparent Licensing"
          description="Select the ideal beat license for your production needs."
          items={[
            {
              title: "Non-Exclusive",
              price: "$150",
              period: "",
              description: "Basic license suited for independent music producers and recording artists.",
              features: [
                "MP3 & WAV files",
                "Standard commercial rights",
                "Personal project usage"
              ],
              button: {
                text: "Inquire License",
                href: "#contact"
              }
            },
            {
              title: "Exclusive",
              price: "$500",
              period: "",
              description: "Professional license featuring stem audio files and unlimited commercial reach.",
              features: [
                "Stems included",
                "Unlimited commercial reach",
                "Royalty-free status",
                "Signed agreement"
              ],
              button: {
                text: "Inquire License",
                href: "#contact"
              }
            },
            {
              title: "Full Buyout",
              price: "$1,500",
              period: "",
              description: "Elite tier granting complete master ownership and exclusive global rights.",
              features: [
                "Complete master ownership",
                "Exclusive global rights",
                "Priority support",
                "Full legal documentation"
              ],
              button: {
                text: "Inquire License",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassQuotes" data-webild-section-id="TestimonialGlassQuotes-1" data-section="testimonial">
        <TestimonialGlassQuotes
          tag="PRODUCER VOICES"
          title="Trusted by Artists and Film Composers"
          items={[
            {
              quote: "AuraBeats is my go-to. The sonic clarity makes mixing so much easier, and the variety is perfect for my sound.",
              name: "Jordan S.",
              role: "Recording Artist",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-man-playing-drums-wearing-headphones_23-2148366436.jpg",
              imageAlt: "Side view man playing drums and wearing headphones"
            },
            {
              quote: "The licensing process is effortless and clear. Every track comes with studio-ready stems that instantly elevate my film score projects.",
              name: "Abigail Morales",
              role: "Film Composer",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-woman-posing-with-headphones_158595-3890.jpg",
              imageAlt: "Portrait beautiful woman posing with headphones"
            },
            {
              quote: "Finding high quality beats with distinct mood tags saved me hours during production. The exclusive stems are completely top tier.",
              name: "Kevin Fletcher",
              role: "Music Producer",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-man-working-studio_23-2150232120.jpg",
              imageAlt: "Side view man working in studio"
            },
            {
              quote: "The warmth and punch in these High Quality beats are unmatched. Having full stem access makes vocal arrangement seamless.",
              name: "Jessica Turner",
              role: "Vocalist",
              imageSrc: "https://img.b2bpic.net/free-photo/pretty-female-singer-listening-sound-headphones-happily-recording-new-song-professional-recording-studio_574295-1755.jpg",
              imageAlt: "Pretty female singer listening sound in headphones happily recording new song in professional recording studio"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqCrossAccordion" data-webild-section-id="FaqCrossAccordion-1" data-section="faq">
        <FaqCrossAccordion
          tag="HELP CENTER"
          title="Frequently Asked Questions"
          description="Everything you need to know about purchasing and licensing."
          items={[
            {
              title: "How do I receive my beats?",
              description: "Files are delivered instantly after payment."
            },
            {
              title: "Can I upgrade my license?",
              description: "Contact us to upgrade to an exclusive license."
            },
            {
              title: "What formats are provided?",
              description: "Standard formats include WAV and MP3."
            },
            {
              title: "Can I use beats for free?",
              description: "Check our free-download section for usage terms."
            },
            {
              title: "What license options do you offer?",
              description: "We offer Non-Exclusive ($150), Exclusive ($500), and Buyout ($1,500) options with signed agreements."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactGlassForm" data-webild-section-id="ContactGlassForm-1" data-section="contact">
        <ContactGlassForm
          title="Custom Beat Inquiries"
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              placeholder: "Enter your full name"
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              placeholder: "hello@example.com"
            },
            {
              name: "message",
              label: "Project Details",
              type: "textarea",
              placeholder: "Describe your beat project or inquiry"
            }
          ]}
          buttonText="Send Inquiry"
          successText="Thank you. We will review your message and reply promptly."
          imageSrc="https://img.b2bpic.net/free-photo/sound-engineer-adjusting-mixer-knobs-nightclub-generated-by-ai_188544-38060.jpg"
          imageAlt="Sound engineer adjusting mixer knobs in nightclub generated by AI"
          sendingText="Sending message..."
          errorText="Could not send message. Please try again."
        />
      </div>
    </>
  );
}
