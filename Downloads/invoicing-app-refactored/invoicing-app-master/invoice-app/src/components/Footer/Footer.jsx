import React from "react";
import { Box, Typography, Grid, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#1A2027",
        color: "white",
        py: 4, // Padding top & bottom
        px: { xs: 2, sm: 4, md: 6 }, // Responsive padding left & right
      }}
    >
      <Grid
        container
        spacing={3}
        justifyContent="space-between"
        alignItems="flex-start"
      >
        {/* Logo Section */}
        <Grid
          item
          xs={12}
          lg={3}
          textAlign={{ xs: "center", lg: "left" }}
          sx={{
            width: { xs: "100%", lg: "auto" }, // Ensures full width on small screens
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
            MyBrand
          </Typography>
          <Typography variant="body2">
            © {new Date().getFullYear()} MyBrand. All rights reserved.
          </Typography>
        </Grid>

        {/* Quick Links Section */}
        <Grid
          item
          xs={12}
          lg={3}
          textAlign={{ xs: "center", lg: "left" }}
          sx={{
            order: { xs: 2, lg: 1 },
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
            Quick Links
          </Typography>
          <Typography variant="body2">Home</Typography>
          <Typography variant="body2">About Us</Typography>
          <Typography variant="body2">Services</Typography>
          <Typography variant="body2">Contact</Typography>
        </Grid>

        {/* Contact Us Section */}
        <Grid
          item
          xs={12}
          lg={3}
          textAlign={{ xs: "center", lg: "left" }}
          sx={{
            order: { xs: 3, lg: 2 },
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
            Contact Us
          </Typography>
          <Typography variant="body2">
            <a
              href="mailto:support@mybrand.com"
              style={{ color: "white", textDecoration: "none" }}
            >
              Email: support@mybrand.com
            </a>
          </Typography>
          <Typography variant="body2">
            <a
              href="tel:+123456789"
              style={{ color: "white", textDecoration: "none" }}
            >
              Phone: +123 456 789
            </a>
          </Typography>
          <Typography variant="body2">
            <a
              href="https://www.google.com/maps?q=123+Main+St,+City"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "white", textDecoration: "none" }}
            >
              Address: 123 Main St, City
            </a>
          </Typography>
        </Grid>

        {/* Follow Us Section */}
        <Grid
          item
          xs={12}
          lg={3}
          textAlign="center"
          sx={{
            order: { xs: 1, lg: 3 },
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
            Follow Us
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: { xs: "center", lg: "flex-start" },
              gap: 2,
            }}
          >
            <IconButton
              sx={{ color: "white" }}
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FacebookIcon />
            </IconButton>
            <IconButton
              sx={{ color: "white" }}
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <TwitterIcon />
            </IconButton>
            <IconButton
              sx={{ color: "white" }}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon />
            </IconButton>
            <IconButton
              sx={{ color: "white" }}
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon />
            </IconButton>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Footer;