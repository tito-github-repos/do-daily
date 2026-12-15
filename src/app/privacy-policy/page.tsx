import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | Drill Daily",
  description:
    "How Drill Daily collects, uses, stores and protects personal information of visitors and registered users.",
};

const COMPANY =
  "TITO Engineering Products & Services (a proprietorship of Kaniselvam Paraman)";

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      `This Privacy Policy explains how ${COMPANY} ("Drill Daily", "we", "us" or "our"), based at B4, Lumiers Enclave, #5/1092, Giri Nagar Main Road, Ramapuram, Chennai 600089, India, handles personal information when you use the Drill Daily website (drilldaily.com) and download the Drill Daily exercise sheet (the "Services"). For the purposes of Indian data protection law, we are the data fiduciary for the information described here.`,
    ],
  },
  {
    heading: "Information we collect",
    paragraphs: [
      "We collect only what we need to run the Services. Depending on how you use Drill Daily, this includes:",
    ],
    bullets: [
      "Registration details: your full name, email address and mobile number, entered on the Register form to download the exercise sheet.",
      "Download records: your email address is checked against our registrations to confirm that you have registered before you can download the sheet.",
      "Messages you send us: anything you share when you email or call us.",
      "Technical and security information: your IP address, browser and device type, the result of our bot-protection check (Cloudflare Turnstile), and signals such as how long a form took to fill, which we use to keep the Services secure and to prevent spam and abuse.",
    ],
    afterBullets: [
      "We do not ask for passwords, payment card details, or government ID numbers.",
    ],
  },
  {
    heading: "How we use your information",
    bullets: [
      "To register you and let you download the exercise sheet.",
      "To recognise that an email address is already registered, so we do not create duplicates.",
      "To contact you about your registration or reply to your questions or feedback.",
      "To tell you about Drill Daily, if you have agreed to hear from us. You can ask us to stop at any time.",
      "To protect the Services against fraud, bots and misuse, and to fix errors and improve the Services.",
      "To comply with legal obligations.",
    ],
    afterBullets: [
      "We do not sell your personal information, and we do not show third-party advertising on the Services.",
    ],
  },
  {
    heading: "Children's privacy",
    paragraphs: [
      "Drill Daily is meant for everyone, including students. We handle the personal information of anyone under 18 with extra care.",
    ],
    bullets: [
      "A parent or guardian is expected to register a child, or give consent for a child to register.",
      "We collect only the details needed to register and send the exercise sheet, and we do not use children's information for tracking, behavioural monitoring or targeted advertising.",
      "A parent or guardian can contact us at any time to see, correct or delete their child's information, or to withdraw consent.",
      "If you believe a child has given us information without a parent or guardian's consent, please contact us and we will delete it.",
    ],
  },
  {
    heading: "Who we share information with",
    paragraphs: [
      "We share information only with service providers who help us run Drill Daily, and only as needed for their service. They act on our instructions and must protect the information:",
    ],
    bullets: [
      "Cloudflare: bot protection and security checks on our forms.",
      "Our hosting and database providers: running the website and storing registration records.",
      "Our email provider: sending emails related to your registration, where we send them.",
    ],
    afterBullets: [
      "We may also disclose information if required by law, court order or a government authority, or to protect the rights, safety and security of our users, the public or the Services. If our business is ever merged or transferred, your information may move to the new owner, who must continue to protect it under this policy.",
    ],
  },
  {
    heading: "Where your information is stored",
    paragraphs: [
      "Our service providers may store and process information on servers located outside India. By using the Services, you understand that your information may be transferred to and processed in those locations, and we take reasonable steps to ensure it stays protected.",
    ],
  },
  {
    heading: "Cookies and similar technologies",
    paragraphs: [
      "We use only what is needed for the Services to work and to keep them secure. The security check on our forms (Cloudflare Turnstile) may use cookies or similar technology to tell humans from bots. We do not use advertising cookies. You can clear or block cookies in your browser settings, but the Register form may then stop working.",
    ],
  },
  {
    heading: "How long we keep information",
    bullets: [
      "Registration details: for as long as the Drill Daily programme runs, and for a reasonable period after, so that you can return and download the sheet again.",
      "Messages and emails: for as long as needed to respond and to keep records of our communication with you.",
    ],
    afterBullets: [
      "When information is no longer needed, we delete it or make it anonymous.",
    ],
  },
  {
    heading: "Your choices and rights",
    paragraphs: ["You (or a parent or guardian, for a child) may ask us to:"],
    bullets: [
      "Tell you what personal information we hold about you and how it is used.",
      "Correct or update inaccurate or incomplete information.",
      "Delete your personal information, subject to anything we must keep by law.",
      "Withdraw your consent for any use that relies on consent, including receiving messages from us.",
      "Raise a grievance about how your information is handled.",
    ],
    afterBullets: [
      "To make a request, email us from the address you registered with. We may need to verify your identity first, and we will respond within a reasonable time.",
    ],
  },
  {
    heading: "Security",
    paragraphs: [
      "We use reasonable technical and organisational safeguards to protect personal information, including encrypted connections (HTTPS), access controls and bot protection on forms. No system is completely secure, so we cannot guarantee absolute security. Please contact us immediately if you suspect that your information has been misused.",
    ],
  },
  {
    heading: "Third-party links",
    paragraphs: [
      "The Services may link to other websites and social media pages. We are not responsible for the privacy practices of those sites, so please read their policies.",
    ],
  },
  {
    heading: "Changes to this Privacy Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time. We will change the \"Last updated\" date at the top of this page and, for significant changes, may also notify you on the website or by email. By continuing to use the Services after the changes take effect, you accept the updated policy.",
    ],
  },
  {
    heading: "Grievance and contact",
    paragraphs: [
      "If you have any question, request or complaint about this Privacy Policy or about your personal information, please contact us using the details below. We will acknowledge your message and respond within a reasonable time.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      lastUpdated="10 December 2026"
      intro={[
        "Your privacy, and especially the privacy of children, matters to us. This policy explains what information Drill Daily collects, why we collect it, who we share it with and what choices you have.",
        "By registering, downloading the exercise sheet or otherwise using the Services, you agree to the practices described here. If a child uses Drill Daily, we ask that a parent or guardian reads this policy too.",
      ]}
      sections={sections}
    />
  );
}