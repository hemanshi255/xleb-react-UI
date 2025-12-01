// ===gridview.jsx===

import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Grid } from "@mui/material";
import Stack from "@mui/material/Stack";
import Layout from "./Layout";

const Gridview = () => {
  return (
    <>
      <Layout>
        {/* ---img-content--- */}

        <Box sx={{ paddingTop: "20px" }}>
          <Box
            sx={{
              position: "relative",
              width: "85%",
              height: { xs: "400px", md: "500px" },
              backgroundImage: "url('titlebar-service.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "12px",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              px: { xs: 2, md: 8 },

              margin: "0 auto",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                bgcolor: "rgba(0, 0, 0, 0.3)",
                borderRadius: "12px",
              }}
            />

            {/* Content */}
            <Box
              sx={{ position: "relative", color: "#fff", maxWidth: "700px" }}
            >
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  lineHeight: 1.1,
                  fontSize: { xs: "36px", md: "64px" },
                }}
              >
                Masonary Grid View
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* ---images--- */}

        <Box sx={{ px: "24px", py: { lg: "80px", md: "50px", xs: "30px" } }}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6, lg: 6 }}>
              <Stack spacing={4}>
                <Box
                  component="img"
                  sx={{ borderRadius: "30px" }}
                  src="portfolio-01.jpg"
                ></Box>

                <Box
                  component="img"
                  sx={{ borderRadius: "30px" }}
                  src="portfolio-03.jpg"
                ></Box>

                <Box
                  component="img"
                  sx={{ borderRadius: "30px" }}
                  src="portfolio-05.jpg"
                ></Box>

                <Box
                  component="img"
                  sx={{ borderRadius: "30px" }}
                  src="portfolio-07.jpg"
                ></Box>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 6, lg: 6 }}>
              <Stack spacing={4}>
                <Box
                  component="img"
                  sx={{ borderRadius: "30px" }}
                  src="portfolio-02.jpg"
                ></Box>

                <Box
                  component="img"
                  sx={{ borderRadius: "30px" }}
                  src="portfolio-04.jpg"
                ></Box>

                <Box
                  component="img"
                  sx={{ borderRadius: "30px" }}
                  src="portfolio-06.jpg"
                ></Box>
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Layout>
    </>
  );
};

export default Gridview;
