// ===About.jsx===

import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import { Grid } from "@mui/material";
import axios from "axios";
import Layout from "./Layout";

const iconCard = {
  icon1: "svgviewer-png-output-1.png",
  icon2: "svgviewer-png-output-2.png",
  icon3: "svgviewer-png-output-3.png",
  icon4: "svgviewer-png-output-4.png",
};

const tags = [
  "Consecte",
  "Immunology",
  "Equipment",
  "Medicine",
  "Scientific",
  "Research",
];

const About = () => {
  const [works, setWorks] = useState([]);

  useEffect(() => {
    axios
      .get(" https://generateapi.techsnack.online/api/aboutCard", {
        headers: { Authorization: " Rs33eHODvLCOWzaL" },
      })
      .then((res) => {
        setWorks(res.data.Data);
      })
      .catch((err) => console.error(err));
  }, []);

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
                About us
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* ---how it work--- */}
        <Box sx={{ padding: "0px 24px" }}>
          <Box
            sx={{
              background: "#001837",
              color: "#fff",
              px: 2,
              paddingBottom: "60px",
              paddingTop: "60px",
              mt: 2,
              borderRadius: "20px",
            }}
          >
            <Box sx={{ textAlign: { lg: "left", md: "left", xs: "center" } }}>
              <Chip
                label="how it works"
                variant="outlined"
                sx={{
                  lineHeight: "22px",
                  color: "#fff",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  borderColor: "#fff",
                  marginBottom: "20px",
                }}
              />

              <Typography
                variant="h2"
                sx={{
                  fontFamily: "Raleway, sans-serif",
                  color: "#fff",
                  textTransform: "capitalize",
                  fontWeight: 400,
                  marginBottom: "20px",
                  lineHeight: { lg: "60px", md: "60px", xs: "40px" },
                  fontSize: { lg: "50px", md: "45px", xs: "30px" },
                  textAlign: { lg: "left", md: "left", xs: "center" },
                }}
              >
                Get amazing cleaning in
                <br />4 simple steps
              </Typography>
            </Box>

            {/* --cards-- */}
            <Grid container spacing={2} justifyContent={"center"}>
              {works.map((item, index) => (
                <Grid size={{ xs: 12, md: 6, lg: 3 }} key={index}>
                  <Box
                    sx={{
                      border: "1px solid #2a3f5f",
                      borderRadius: "16px",
                      padding: "32px",
                      textAlign: "center",
                      backgroundColor: "#062143",
                    }}
                  >
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        color: "#fff",
                        mb: 1,
                        textTransform: "capitalize",
                        fontSize: "21px",
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography sx={{ color: "#9bbad1", mb: 3 }}>
                      {item.desc}
                    </Typography>

                    <Box
                      component="img"
                      sx={{
                        height: "50px",
                        width: "50px",
                        filter:
                          "brightness(0) saturate(100%) invert(32%) sepia(82%) saturate(3000%) hue-rotate(190deg) brightness(95%) contrast(95%)",
                      }}
                      src={iconCard[item.icon]}
                    ></Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>

        {/* ---slider--- */}

        <Box
          sx={{
            px: "24px",
            mt: 4,
          }}
        >
          <Box
            sx={{
              width: "100%",
              overflow: "hidden",
              whiteSpace: "nowrap",
              background: "#fff",
              borderRadius: "20px",
              py: { xs: 2, md: 4 },
              display: "flex",
              alignItems: "center",
            }}
          >
            {/* slider */}
            <Box
              sx={{
                display: "inline-block",
                animation: "marquee 15s linear infinite",
              }}
            >
              {[...tags, ...tags].map((item, index) => (
                <>
                  <Typography
                    key={index}
                    component="span"
                    sx={{
                      fontSize: { xs: "24px", md: "36px" },
                      fontWeight: 600,
                      color: "#071a34",
                      textTransform: "uppercase",
                      mx: 4,
                      display: "inline-block",
                    }}
                  >
                    {item}
                  </Typography>

                  <Typography
                    component="span"
                    sx={{
                      fontSize: { xs: "26px", md: "40px" },
                      fontWeight: 700,
                      color: "#00a2ff",
                      mx: 3,
                    }}
                  >
                    +
                  </Typography>
                </>
              ))}
            </Box>

            {/* Animation Keyframes */}
            <style>
              {`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}
            </style>
          </Box>
        </Box>
      </Layout>
    </>
  );
};

export default About;
