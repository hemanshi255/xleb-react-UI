// ===servicepage.jsx===

import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import axios from "axios";
import Link from "@mui/material/Link";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Layout from "./Layout";

const cardImg = {
  img1: "service-img-01.jpg",
  img2: "service-img-02.jpg",
  img3: "service-img-03.jpg",
  img4: "service-img-04.jpg",
  img5: "service-img-05.jpg",
  img6: "service-img-06.jpg",
  img7: "service-img-07.jpg",
  img8: "service-img-08.jpg",
  img9: "service-img-09.jpg",
};

const ServicePage = () => {
  const [content, setContent] = useState([]);

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/serviceCard", {
        headers: { Authorization: " Rs33eHODvLCOWzaL" },
      })
      .then((res) => {
        setContent(res.data.Data);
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
                Services
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* ---services-cards--- */}

        <Box sx={{ px: "24px", py: { lg: "80px", md: "50px", xs: "30px" } }}>
          <Grid container spacing={2}>
            {content.map((item) => (
              <Grid
                item
                key={item._id}
                size={{ xs: 12, md: 6, lg: 4 }}
                justifyItems={"center"}
              >
                <Card
                  sx={{
                    padding: "20px 20px 45px",
                    backgroundColor: "#fff",
                    borderRadius: "30px 30px 30px 30px",
                    width: "340px",
                  }}
                >
                  <CardContent>
                    <Box
                      component="img"
                      src={cardImg[item.img]}
                      sx={{
                        width: "100%",
                        height: "auto",
                        border: "none",
                        marginBottom: "25px",
                        borderRadius: "30px",
                      }}
                    ></Box>

                    <Box
                      sx={{
                        padding: "0px 10px",
                        textAlign: { lg: "left", md: "left", xs: "center" },
                      }}
                    >
                      <Link
                        underline="none"
                        href=""
                        sx={{
                          textTransform: "uppercase",
                          color: "#3772ff",
                          lineHeight: "24px",
                          fontSize: "15px",
                        }}
                      >
                        {item.department}
                      </Link>

                      <Typography
                        variant="h3"
                        sx={{
                          fontSize: "26px",
                          lineHeight: "32px",
                          paddingRight: "50px",
                          textTransform: "capitalize",
                        }}
                      >
                        <Link
                          href=""
                          underline="none"
                          sx={{
                            color: "#001837",
                            textAlign: { lg: "left", md: "left", xs: "center" },
                          }}
                        >
                          {item.title}
                        </Link>
                      </Typography>

                      <Box
                        sx={{
                          borderTop: "1px solid #0119381a",
                          padding: "20px 65px 0px 0px",
                          marginTop: "40px",
                          color: "#666",
                          textAlign: { lg: "left", md: "left", xs: "center" },
                        }}
                      >
                        {item.desc}
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Layout>
    </>
  );
};

export default ServicePage;
