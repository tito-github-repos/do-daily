"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "", icon: LinkedInIcon },
  { label: "Instagram", href: "", icon: InstagramIcon },
  { label: "Facebook", href: "", icon: FacebookIcon },
];

const LEGAL_LINKS = [
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

const socialIconSx = {
  color: "rgba(255, 255, 255, 0.7)",
  borderRadius: "50%",
  transition: "color 0.25s ease, background-color 0.25s ease",
  "&:hover": {
    color: "var(--white)",
    backgroundColor: "var(--primary)",
  },
} as const;

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: "1px solid",
        borderColor: "rgba(255, 255, 255, 0.1)",
        bgcolor: "var(--black)",
        py: { xs: 3, md: 3 },
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            textAlign: { xs: "center", md: "left" },
            gap: { xs: 2, md: 3 },
          }}
        >
          {/* Copyright */}
          <Typography
            variant="body2"
            sx={{
              color: "rgba(255, 255, 255, 0.7)",
              order: { xs: 3, md: 1 },
              fontSize: { xs: "0.8rem", md: "0.875rem" },
            }}
          >
            &copy; 2026 Drill Daily. All rights reserved.
          </Typography>

          {/* Social icons */}
          {/* <Box sx={{ display: "flex", gap: 1, order: { xs: 1, md: 2 } }}>
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <IconButton
                key={label}
                component="a"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                size="small"
                sx={socialIconSx}
              >
                <Icon fontSize="small" />
              </IconButton>
            ))}
          </Box> */}

          {/* Legal links */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              columnGap: { xs: 2, sm: 3 },
              rowGap: 0.5,
              order: { xs: 2, md: 3 },
            }}
          >
            {LEGAL_LINKS.map((link) => (
              <Typography
                key={link.href}
                component={Link}
                href={link.href}
                variant="body2"
                sx={{
                  color: "rgba(255, 255, 255, 0.7)",
                  textDecoration: "none",
                  fontSize: { xs: "0.8rem", md: "0.875rem" },
                  transition: "color 0.25s ease",
                  "&:hover": {
                    color: "var(--primary)",
                  },
                }}
              >
                {link.label}
              </Typography>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}