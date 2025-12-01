// ===team.jsx===

import React, { useState, useEffect } from "react";
import { Box, Button, Grid, Typography } from "@mui/material";
import axios from "axios";
import { IoShareSocial } from "react-icons/io5";
import Layout from "./Layout";
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

const teamImg = {
  img1: "team-img-01.jpg",
  img2: "team-img-02.jpg",
  img3: "team-img-03.jpg",
  img4: "team-img-04.jpg",
  img5: "team-img-05.jpg",
  img6: "team-img-06.jpg",
  img7: "team-img-07.jpg",
  img8: "team-img-08.jpg",
};

const Team = () => {
  const [team, setTeam] = useState([]);

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/team", {
        headers: { Authorization: " Rs33eHODvLCOWzaL" },
      })
      .then((res) => {
        setTeam(res.data.Data);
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
                Our Team
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* --team-card--- */}
        <Box sx={{ px: "24px", py: { lg: "80px", md: "50px", xs: "30px" } }}>
          <Grid container spacing={3} justifyContent={"center"}>
            {team.map((item) => (
              <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                <Box
                  sx={{
                    position: "relative",
                    backgroundColor: "#fff",
                    overflow: "hidden",
                    borderRadius: "30px",
                  }}
                >
                  <Box
                    component="img"
                    sx={{ width: "100%", borderRadius: "30px" }}
                    src={teamImg[item.img]}
                  ></Box>
                  <Box
                    sx={{
                      padding: "35px 45px 40px 30px ",
                      position: "relative",
                    }}
                  >
                    <Box sx={{ paddingRight: "52px" }}>
                      <Typography
                        variant="h3"
                        sx={{
                          fontSize: "22px",
                          lineHeight: "28px",
                          marginBottom: "5px",
                          textAlign: "left",
                          textTransform: "capitalize",
                        }}
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{ color: "#666", textAlign: "left" }}
                      >
                        {item.occupation}
                      </Typography>
                    </Box>

                    {/* share-btn */}
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: 0,
                        right: "45px",
                        zIndex: 6,
                        "&:hover .share-icons": {
                          opacity: 1,
                          transform: "translateY(0)",
                          pointerEvents: "auto",
                        },
                      }}
                    >
                      <Button
                        sx={{
                          width: "60px",
                          height: "50px",
                          borderRadius: "50px 50px 0 0",
                          backgroundColor: "#eaf1ff",
                          color: "#011938",
                        }}
                      >
                        <IoShareSocial />
                      </Button>

                      {/* social-icon */}
                      <Box
                        className="share-icons"
                        sx={{
                          position: "absolute",
                          top: "-180px",
                          left: "10px",
                          display: "flex",
                          flexDirection: "column",
                          gap: "8px",
                          opacity: 0,
                          pointerEvents: "none",
                          transform: "translateY(20px)",
                          transition: "all 0.4s ease",
                        }}
                      >
                        {[
                          FaFacebookF,
                          FaXTwitter,
                          FaLinkedinIn,
                          FaInstagram,
                        ].map((Icon, idx) => (
                          <Box
                            key={idx}
                            sx={{
                              width: "40px",
                              height: "40px",
                              borderRadius: "50%",
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              backgroundColor: "blue",
                              color: "#fff",
                            }}
                          >
                            <Icon />
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Layout>
    </>
  );
};

export default Team;
