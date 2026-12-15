"use client";

import { Box, Container, Divider, Link as MuiLink, Typography } from "@mui/material";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  afterBullets?: string[];
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  intro: string[];
  sections: LegalSection[];
};

const GREEN = "#16a34a";

// Contact details shown at the bottom of every legal page
const CONTACT = {
  email: "drilldailyusers@gmail.com",
  phone: "+91 9499953257",
  phoneHref: "tel:+919499953257",
  address:
    "B4, Lumiers Enclave, #5/1092, Giri Nagar Main Road, Ramapuram, Chennai 600089, Tamil Nadu, India",
};

export default function LegalPage({
  eyebrow,
  title,
  lastUpdated,
  intro,
  sections,
}: LegalPageProps) {
  return (
    <Box component="main" sx={{ bgcolor: "#fff", color: "#111827" }}>
      {/* Hero */}
      <Box sx={{ bgcolor: "#f0fdf4", borderBottom: "1px solid #e5e7eb", py: { xs: 5, md: 8 } }}>
        <Container maxWidth="md">
          {/* <Typography
            sx={{
              color: GREEN,
              fontWeight: 700,
              letterSpacing: 2,
              fontSize: 13,
              textTransform: "uppercase",
              mb: 1,
            }}
          >
            {eyebrow}
          </Typography> */}
          <Typography
            component="h1"
            sx={{ fontWeight: 800, fontSize: { xs: 32, md: 44 }, lineHeight: 1.15, mb: 1.5 }}
          >
            {title}
          </Typography>
          <Typography sx={{ color: "#6b7280", fontSize: 14 }}>
            Last updated: {lastUpdated}
          </Typography>
        </Container>
      </Box>

      {/* Body */}
      <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
        {intro.map((text, i) => (
          <Typography key={i} sx={{ color: "#374151", lineHeight: 1.8, mb: 2 }}>
            {text}
          </Typography>
        ))}

        {sections.map((section, index) => (
          <Box key={section.heading} component="section" sx={{ mt: 4 }}>
            <Typography
              component="h2"
              sx={{ fontWeight: 700, fontSize: { xs: 20, md: 22 }, mb: 1.5 }}
            >
              {index + 1}. {section.heading}
            </Typography>

            {section.paragraphs?.map((text, i) => (
              <Typography key={i} sx={{ color: "#374151", lineHeight: 1.8, mb: 1.5 }}>
                {text}
              </Typography>
            ))}

            {section.bullets && (
              <Box component="ul" sx={{ pl: 3, my: 1, color: "#374151" }}>
                {section.bullets.map((item, i) => (
                  <Box component="li" key={i} sx={{ lineHeight: 1.8, mb: 0.5 }}>
                    {item}
                  </Box>
                ))}
              </Box>
            )}

            {section.afterBullets?.map((text, i) => (
              <Typography key={i} sx={{ color: "#374151", lineHeight: 1.8, mt: 1.5 }}>
                {text}
              </Typography>
            ))}
          </Box>
        ))}

        <Divider sx={{ my: 5 }} />

        {/* Contact card */}
        <Box
          sx={{
            border: "1px solid #e5e7eb",
            borderRadius: 3,
            p: { xs: 2.5, md: 3.5 },
            bgcolor: "#f9fafb",
          }}
        >
          <Typography sx={{ fontWeight: 700, fontSize: 18, mb: 1.5 }}>Contact us</Typography>
          <Typography sx={{ color: "#374151", lineHeight: 1.8 }}>
            Email:{" "}
            <MuiLink href={`mailto:${CONTACT.email}`} underline="hover" sx={{ color: GREEN }}>
              {CONTACT.email}
            </MuiLink>
          </Typography>
          <Typography sx={{ color: "#374151", lineHeight: 1.8 }}>
            Phone:{" "}
            <MuiLink href={CONTACT.phoneHref} underline="hover" sx={{ color: GREEN }}>
              {CONTACT.phone}
            </MuiLink>
          </Typography>
          <Typography sx={{ color: "#374151", lineHeight: 1.8 }}>
            Address: {CONTACT.address}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}