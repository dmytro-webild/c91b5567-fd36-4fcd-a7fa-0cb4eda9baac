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
      <FacetGlowBackdrop />

      <LoaderGlowRise
        wordmark={[
          "LISBON GLASS"
        ]}
        introDelay={1.3}
      />

      <div id="home" data-webild-section="HeroGlassCube" data-webild-section-id="HeroGlassCube-1" data-section="home">
        <HeroGlassCube
          titleLines={[
            {
              text: "Objects for rooms"
            },
            {
              text: "that are lived in."
            }
          ]}
          primaryButton={{
            text: "View objects",
            href: "#services"
          }}
          tag="Hand-cast glass"
          statement="Small runs, heavy glass, quiet form."
          label="Lisbon studio"
          description="We design and cast glass objects in our Lisbon studio. Small runs, solid weight, made to last."
          shape="ring"
          introDelay={1.3}
        />
      </div>

      <div id="services" data-webild-section="ServicesGlassFacets" data-webild-section-id="ServicesGlassFacets-1" data-section="services">
        <ServicesGlassFacets
          tag="STUDIO COLLECTION"
          title="What we make"
          description="Objects, editions and commissions, all cast and finished in our own studio."
          items={[
            {
              title: "Objects",
              description: "Vases, bowls and weights in small runs of fifty.",
              imageSrc: "https://img.b2bpic.net/free-photo/preparing-sake-japanese-beverage_23-2150158656.jpg",
              imageAlt: "Preparing sake japanese beverage",
              href: "#pricing",
              linkText: "View piece"
            },
            {
              title: "Lighting",
              description: "Cast glass shades that colour a room from inside.",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-modern-lamp-design-with-lighting_23-2151047517.jpg",
              imageAlt: "3d modern lamp design with lighting",
              href: "#pricing",
              linkText: "View piece"
            },
            {
              title: "Commissions",
              description: "One piece, made for one space, from the first sketch.",
              imageSrc: "https://img.b2bpic.net/free-photo/detail-shot-high-rise-buildings-modern-city_1359-829.jpg",
              imageAlt: "detail shot of high-rise buildings in modern city",
              href: "#pricing",
              linkText: "Inquire"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingGlassColumns" data-webild-section-id="PricingGlassColumns-1" data-section="pricing">
        <PricingGlassColumns
          tag="EDITIONS & PRICING"
          title="Studio Editions"
          description="Limited runs and custom glass pieces crafted in our Lisbon studio."
          items={[
            {
              title: "Single object",
              price: "€480",
              period: "from, per piece",
              description: "A piece from the current collection.",
              features: [
                "Choice of 38 colours",
                "Signed and numbered",
                "Ships in two weeks"
              ],
              button: {
                text: "Shop objects",
                href: "#contact"
              }
            },
            {
              title: "Studio edition",
              price: "€1,200",
              period: "set of three",
              description: "Matching cast pieces created in small runs.",
              features: [
                "Custom colour palette",
                "Numbered certificate",
                "Fitted wooden crate"
              ],
              button: {
                text: "Order edition",
                href: "#contact"
              }
            },
            {
              title: "Architectural commission",
              price: "Custom",
              period: "per project",
              description: "Bespoke glass installation created for your space.",
              features: [
                "Full studio consultation",
                "Custom mould casting",
                "On-site installation support"
              ],
              button: {
                text: "Inquire commission",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassQuotes" data-webild-section-id="TestimonialGlassQuotes-1" data-section="testimonial">
        <TestimonialGlassQuotes
          tag="KIND WORDS"
          title="Collector & Architect Reviews"
          items={[
            {
              quote: "The vase catches the morning light and throws it across the whole room. Guests always ask about it.",
              name: "Ines Rocha",
              role: "Collector",
              imageSrc: "https://img.b2bpic.net/free-photo/young-fashion-designer-working-her-workshop-alone_23-2148877349.jpg",
              imageAlt: "Young fashion designer working in her workshop alone"
            },
            {
              quote: "They cast forty shades for our lobby and every one matched the sample to the hair.",
              name: "Jonas Reid",
              role: "Architect",
              imageSrc: "https://img.b2bpic.net/free-photo/man-with-blueprint-copy-space_23-2148269819.jpg",
              imageAlt: "Man with blueprint and copy space"
            },
            {
              quote: "Patient, precise and honest about what glass can and cannot do. We will work with them again.",
              name: "Mara Voss",
              role: "Interior designer",
              imageSrc: "https://img.b2bpic.net/free-photo/professional-services-young-creative-woman_329181-11595.jpg",
              imageAlt: "Professional services of young but creative woman"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqCrossAccordion" data-webild-section-id="FaqCrossAccordion-1" data-section="faq">
        <FaqCrossAccordion
          tag="QUESTIONS"
          title="Frequently Asked Questions"
          description="Anything else, write to us and a maker will answer within two days."
          items={[
            {
              title: "How long does an order take?",
              description: "Pieces from the collection ship in about two weeks. Editions and commissions take eight to twelve weeks, depending on the mould."
            },
            {
              title: "Can I choose my own colour?",
              description: "Yes. Pick from the 38 colours in our library, or we can mix a new one for editions of twenty pieces or more."
            },
            {
              title: "Is every piece the same?",
              description: "No two are identical. Small bubbles and shifts in tone are part of hand-cast glass and are never treated as flaws."
            },
            {
              title: "How do you ship glass?",
              description: "Every piece travels in a fitted crate with full insurance. If anything arrives damaged, we cast it again."
            },
            {
              title: "Can I visit the studio?",
              description: "We open the studio on the first Saturday of each month. Book a slot and you can watch a pour."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactGlassForm" data-webild-section-id="ContactGlassForm-1" data-section="contact">
        <ContactGlassForm
          title="Studio Inquiries"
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
              placeholder: "Describe your project or commission request"
            }
          ]}
          buttonText="Send Inquiry"
          successText="Thank you. We will review your message and reply promptly."
          imageSrc="https://img.b2bpic.net/free-photo/laptop-screen-showing-interface-music-program-working-with-sound_169016-21013.jpg"
          imageAlt="glass blowing studio craftsman working"
          sendingText="Sending message..."
          errorText="Could not send message. Please try again."
        />
      </div>
    </>
  );
}
