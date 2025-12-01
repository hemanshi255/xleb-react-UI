// ===history.jsx===

import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Grid, Stack } from "@mui/material";
import axios from "axios";
import Chip from "@mui/material/Chip";
import { HiSlash } from "react-icons/hi2";
import Link from "@mui/material/Link";
import Card from "@mui/material/Card";
import Layout from "./Layout";

const icons = {
  icon1: "svgviewer-png-output-1.png",
  icon2: "svgviewer-png-output-5.png",
  icon3: "svgviewer-png-output-2.png",
};

const hisImg = {
  img1: "blog-img-09.jpg",
  img2: "blog-img-08.jpg",
  img3: "blog-img-07.jpg",
};

const History = () => {
  const [his, setHis] = useState([]);
  const [blog, setBlog] = useState([]);

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/history", {
        headers: { Authorization: " Rs33eHODvLCOWzaL" },
      })
      .then((res) => {
        setHis(res.data.Data);
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    axios
      .get(" https://generateapi.techsnack.online/api/historyblog", {
        headers: { Authorization: " Rs33eHODvLCOWzaL" },
      })
      .then((res) => {
        setBlog(res.data.Data);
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
                Our History
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* ---cards--- */}

        <Box sx={{ px: "24px", py: { lg: "80px", md: "50px", xs: "30px" } }}>
          <Grid container spacing={3} justifyContent={"center"}>
            {his.map((item) => (
              <Grid size={{ xs: 12, md: 4, lg: 4 }}>
                <Box
                  sx={{
                    padding: "45px 25px",
                    backgroundColor: "#fff",
                    borderRadius: "30px",
                    marginBottom: "10px",
                    position: "relative",
                  }}
                >
                  <Stack direction={"row"} alignItems={"center"}>
                    <Box sx={{ marginRight: "15px" }}>
                      <Box
                        component="img"
                        src={icons[item.icon]}
                        sx={{
                          backgroundColor: "#eaf1ff",
                          borderRadius: "50%",
                          height: "70px",
                          width: "70px",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          fontSize: "40px",
                          lineHeight: "50px",
                          color: "#011938",
                        }}
                      ></Box>
                    </Box>

                    <Typography
                      variant="h2"
                      sx={{
                        fontSize: "18px",
                        lineHeight: "20px",
                        fontWeight: 500,
                        textTransform: "capitalize",
                        color: "#011938",
                      }}
                    >
                      {item.title}
                    </Typography>
                  </Stack>

                  <Box
                    sx={{
                      marginTop: "25px",
                      paddingTop: "25px",
                      paddingBottom: "10px",
                      borderTop: "1px solid #0119381a",
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{ marginBottom: "15px", color: "#666" }}
                    >
                      {item.desc}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* ---blog--- */}

        <Box
          sx={{
            padding: "0px 24px 70px 24px",
            textAlign: { lg: "left", md: "left", xs: "center" },
          }}
        >
          <Chip
            label="from our blog"
            variant="outlined"
            sx={{
              lineHeight: "22px",
              color: "#001837",
              textTransform: "uppercase",
              fontWeight: 700,
              borderColor: "#001837",
              marginBottom: "20px",
            }}
          />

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
              textAlign: { lg: "left", md: "left", xs: "center" },
            }}
          >
            Read the christian news
          </Typography>

          <Grid container spacing={2}>
            {blog.map((item) => (
              <Grid
                item
                key={item._id}
                size={{ xs: 12, md: 6, lg: 4 }}
                justifyItems={"center"}
              >
                <Card
                  sx={{
                    padding: "15px 15px 30px 15px",
                    backgroundColor: "#fff",
                    borderRadius: "30px",
                    width: { lg: "340px", md: "340px", xs: "300px" },
                  }}
                >
                  <Box
                    component="img"
                    src={hisImg[item.img]}
                    sx={{
                      width: "100%",
                      height: "auto",
                      border: "none",
                      marginBottom: "25px",
                      borderRadius: "30px",
                    }}
                  ></Box>

                  <Box sx={{ padding: "0px 40px 0px 15px" }}>
                    <Stack
                      direction={"row"}
                      sx={{ alignItems: "center", marginBottom: "10px" }}
                    >
                      <Box sx={{ alignItems: "center" }}>
                        <Typography
                          variant="span"
                          sx={{ color: "#666", marginRight: "10px" }}
                        >
                          {item.date}
                        </Typography>
                        <HiSlash />
                      </Box>

                      <Link href="" underline="none" sx={{ color: "#3772ff" }}>
                        {item.link}
                      </Link>
                    </Stack>

                    <Typography
                      variant="h3"
                      sx={{
                        fontSize: "26px",
                        lineHeight: "32px",
                        marginBottom: "15px",
                        overflow: "hidden",
                        color: "#001837",
                        textTransform: "capitalize",
                        "&:hover": { color: "#3786fdff" },
                      }}
                    >
                      {item.title}
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Layout>
    </>
  );
};

export default History;
