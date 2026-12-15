import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions | Drill Daily",
  description:
    "Terms and Conditions for using the Drill Daily website and its free daily mental fitness exercise sheet.",
};

const COMPANY =
  "TITO Engineering Products & Services (a proprietorship of Kaniselvam Paraman)";

const sections: LegalSection[] = [
  {
    heading: "Acceptance of these Terms",
    paragraphs: [
      `These Terms & Conditions ("Terms") govern your access to and use of the Drill Daily website (drilldaily.com) and the services on it (together, the "Services"). The Services are operated by ${COMPANY} ("Drill Daily", "we", "us" or "our"), Chennai, India.`,
      "By registering, downloading the exercise sheet, sending us a message or otherwise using the Services, you confirm that you have read, understood and agreed to these Terms and our Privacy Policy. If you do not agree, please do not use the Services.",
    ],
  },
  {
    heading: "About Drill Daily",
    paragraphs: [
      "Drill Daily is a daily mental fitness initiative. It offers simple, focused exercises that take about 10 minutes a day to help you build focus, memory and confidence. Depending on what is available at the time, the Services include:",
    ],
    bullets: [
      "Information about Drill Daily and its warm-up exercises.",
      "A free Drill Daily exercise sheet (Exercise 1 and Exercise 2) that you can download after registering.",
      "A contact section for questions and feedback.",
    ],
    afterBullets: [
      "We may add, change, suspend or remove any feature at any time.",
    ],
  },
  {
    heading: "Eligibility and children",
    paragraphs: [
      "Drill Daily is meant for everyone, from students to professionals. If you are under 18 years of age, you may use the Services only with the knowledge, consent and supervision of a parent or legal guardian. A parent or guardian who registers a child, or allows a child to use the Services, accepts these Terms on the child's behalf and is responsible for the child's use of the Services.",
    ],
  },
  {
    heading: "Registration and your details",
    bullets: [
      "To download the exercise sheet you need to register with your full name, email address and mobile number.",
      "You agree to give accurate and current information and not to use someone else's details without their permission.",
      "Each email address can be registered only once. If you register again with the same email address, we will tell you that it is already registered and let you download the sheet.",
      "A mobile number may be used for more than one registration.",
      "We may refuse or remove a registration that we reasonably believe is false, automated or abusive.",
    ],
  },
  {
    heading: "Free Services",
    paragraphs: [
      "The Drill Daily exercise sheet and the other Services described on this website are currently free of charge. We do not take any payment on this website. If we introduce a paid service in the future, its price and terms will be shown clearly before you buy it, and these Terms will be updated.",
    ],
  },
  {
    heading: "Content and intellectual property",
    paragraphs: [
      "All content on the Services, including the exercise sheet, exercises, text, designs, logos (including the Drill Daily name and logo), illustrations and graphics, belongs to us or our licensors and is protected by copyright and other laws.",
      "Subject to these Terms, we grant you a limited, personal, non-exclusive, non-transferable, revocable licence to download, print and use the exercise sheet for your own (or your family's) non-commercial use.",
    ],
    bullets: [
      "You may share the website link with friends and family, but you may not upload, republish or redistribute the exercise sheet itself on any other website, group, app or storage service.",
      "You may not sell the exercise sheet, change it and present it as your own, or use it to build a competing product, without our written permission.",
      "Schools, institutions and organisations that want to use the content for groups or classes must contact us for permission first.",
    ],
  },
  {
    heading: "Acceptable use",
    paragraphs: ["You agree not to:"],
    bullets: [
      "Use bots, scripts or other automated tools to submit forms or download files.",
      "Try to bypass, probe, disrupt or overload the security, bot-protection or access controls of the Services.",
      "Submit false, misleading or abusive information, or use the forms to send spam.",
      "Access or try to access another person's data.",
      "Use the Services for any unlawful purpose.",
    ],
  },
  {
    heading: "No medical advice and no guarantee of results",
    paragraphs: [
      "Drill Daily exercises are meant for general mental fitness and learning. They are not medical advice, diagnosis or treatment, and are not a substitute for professional advice from a doctor, psychologist or other qualified person.",
      "Individual results vary with age, effort, regularity of practice and other factors. We do not promise any particular improvement in focus, memory, confidence, marks or performance.",
    ],
  },
  {
    heading: "Third-party services",
    paragraphs: [
      "The Services rely on third-party providers, for example Cloudflare (security checks on forms) and our hosting, database and email providers. Their own terms and policies apply to your use of those services, and we are not responsible for them. The Services may also link to other websites and social media pages that we do not control.",
    ],
  },
  {
    heading: "Availability and changes to the Services",
    paragraphs: [
      "We try to keep the Services available and accurate, but we do not promise that they will be uninterrupted, error-free or free of delays. There may be downtime for maintenance, updates, or reasons beyond our control.",
    ],
  },
  {
    heading: "Disclaimer of warranties",
    paragraphs: [
      "To the fullest extent permitted by law, the Services are provided on an \"as is\" and \"as available\" basis, without warranties of any kind, whether express or implied, including warranties of merchantability, fitness for a particular purpose and non-infringement.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "To the fullest extent permitted by law, we will not be liable for any indirect, incidental, special, consequential or punitive loss or damage, or for any loss of data, profits or opportunity, arising out of or in connection with your use of (or inability to use) the Services. As the Services are free, our total liability for any claim relating to them is limited to the extent permitted by law. Nothing in these Terms limits any liability that cannot be limited under applicable law.",
    ],
  },
  {
    heading: "Suspension and termination",
    paragraphs: [
      "You may stop using the Services at any time. We may suspend or end your access, with or without notice, if you breach these Terms or if we are required to do so by law. Sections that by their nature should continue (including intellectual property, disclaimers, limitation of liability and governing law) will continue to apply.",
    ],
  },
  {
    heading: "Changes to these Terms",
    paragraphs: [
      "We may update these Terms from time to time. When we do, we will change the \"Last updated\" date at the top of this page and, for significant changes, may also notify you on the website or by email. By continuing to use the Services after the changes take effect, you accept the updated Terms.",
    ],
  },
  {
    heading: "Governing law and jurisdiction",
    paragraphs: [
      "These Terms are governed by the laws of India. Subject to applicable law, the courts at Chennai, Tamil Nadu, will have exclusive jurisdiction over any dispute arising out of or relating to these Terms or the Services. We encourage you to contact us first so we can try to resolve any concern informally.",
    ],
  },
  {
    heading: "Grievances and contact",
    paragraphs: [
      "If you have a question, complaint or feedback about these Terms or the Services, please contact us using the details below. We will acknowledge and respond within a reasonable time.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & Conditions"
      lastUpdated="10 December 2026"
      intro={[
        "Welcome to Drill Daily. Please read these Terms & Conditions carefully before using our website or downloading our exercise sheet. They explain the rules for using Drill Daily, what you can expect from us, and what we expect from you.",
        "If a child uses Drill Daily, we ask that a parent or guardian reads these Terms together with the child.",
      ]}
      sections={sections}
    />
  );
}