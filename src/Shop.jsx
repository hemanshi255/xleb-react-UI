// ===shop.jsx===

import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Layout from "./Layout";

const Shop = () => {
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
              sx={{ position: "relative", color: "#fff", maxWidth: "600px" }}
            >
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  lineHeight: 1.1,
                  fontSize: { xs: "36px", md: "64px" },
                }}
              >
                Shop
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* ---title--- */}

        <Box sx={{ px: "24px", py: { lg: "80px", md: "50px", xs: "30px" } }}>
          <Typography
            variant="h2"
            sx={{
              fontFamily: "Raleway, sans-serif",
              color: "#001837",
              textTransform: "capitalize",
              fontWeight: 400,
              marginBottom: "20px",
              lineHeight: { lg: "60px", md: "60px", xs: "40px" },
              fontSize: { lg: "50px", md: "45px", xs: "30px" },
            }}
          >
            Great things are on the horizon
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#666",
              marginTop: "25px",
              marginBottom: "30px",
              fontSize: "17px",
            }}
          >
            Something big is brewing! Our store is in the works and will be
            launching soon!
          </Typography>
        </Box>
      </Layout>
    </>
  );
};

export default Shop;
