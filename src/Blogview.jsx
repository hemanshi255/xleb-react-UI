// ===blogview.jsx===

import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Grid } from "@mui/material";
import Stack from "@mui/material/Stack";
import { HiSlash } from "react-icons/hi2";
import Link from "@mui/material/Link";
import Card from "@mui/material/Card";
import axios from "axios";
import Layout from "./Layout";

const hisImg = {
  img1: "blog-img-02.jpg",
  img2: "blog-img-04.jpg",
  img3: "blog-img-06.jpg",
  img4: "blog-img-08.jpg",
};

const blogImg = {
  img1: "blog-img-03.jpg",
  img2: "blog-img-05.jpg",
  img3: "blog-img-07.jpg",
};

const Blogview = () => {
  const [blogview1, setBlogView1] = useState([]);
  const [blogview2, setBlogView2] = useState([]);

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/blogview1", {
        headers: { Authorization: " Rs33eHODvLCOWzaL" },
      })
      .then((res) => {
        setBlogView1(res.data.Data);
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/blogview2", {
        headers: { Authorization: " Rs33eHODvLCOWzaL" },
      })
      .then((res) => {
        setBlogView2(res.data.Data);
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
              sx={{ position: "relative", color: "#fff", maxWidth: "670px" }}
            >
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  lineHeight: 1.1,
                  fontSize: { xs: "36px", md: "64px" },
                }}
              >
                Blog Masonry View
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* ----blog-content--- */}

        <Box sx={{ px: "24px", py: { lg: "80px", md: "50px", xs: "30px" } }}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6, lg: 6 }}>
              <Stack spacing={4} sx={{ alignItems: "center" }}>
                {blogview1.map((item) => (
                  <Card
                    sx={{
                      padding: "15px 15px 30px 15px",
                      backgroundColor: "#fff",
                      borderRadius: "30px 30px 30px 30px",
                      width: { lg: "500px", md: "450px", xs: "300px" },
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

                        <Link
                          href=""
                          underline="none"
                          sx={{ color: "#3772ff" }}
                        >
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
                          textAlign: "left",
                          "&:hover": { color: "#3786fdff" },
                        }}
                      >
                        {item.title}
                      </Typography>
                    </Box>
                  </Card>
                ))}
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 6, lg: 6 }}>
              <Stack spacing={4} sx={{ alignItems: "center" }}>
                {blogview2.map((item) => (
                  <Card
                    sx={{
                      padding: "15px 15px 30px 15px",
                      backgroundColor: "#fff",
                      borderRadius: "30px 30px 30px 30px",
                      width: { lg: "500px", md: "450px", xs: "300px" },
                    }}
                  >
                    <Box
                      component="img"
                      src={blogImg[item.img]}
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

                        <Link
                          href=""
                          underline="none"
                          sx={{ color: "#3772ff" }}
                        >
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
                          textAlign: "left",
                          "&:hover": { color: "#3786fdff" },
                        }}
                      >
                        {item.title}
                      </Typography>
                    </Box>
                  </Card>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Layout>
    </>
  );
};

export default Blogview;
