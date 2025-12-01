// ===Element.jsx===

import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Grid, Link, Stack } from "@mui/material";
import axios from "axios";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Layout from "./Layout";

const icons = {
  icon1: "svgviewer-png-output-6.png",
  icon2: "svgviewer-png-output-7.png",
  icon3: "svgviewer-png-output-8.png",
};

const iconCard = {
  icon1: "svgviewer-png-output-5.png",
  icon2: "svgviewer-png-output-3.png",
  icon3: "svgviewer-png-output-1.png",
};

const portImg = {
  img1: "portfolio-01.jpg",
  img2: "portfolio-02.jpg",
  img3: "portfolio-03.jpg",
  img4: "portfolio-01.jpg",
  img5: "portfolio-02.jpg",
  img6: "portfolio-03.jpg",
};

const settings = {
  dots: true,
  infinite: true,
  speed: 800,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3500,
  responsive: [
    {
      breakpoint: 960,
      settings: { slidesToShow: 1 },
    },
  ],
};

const Element = (props) => {
  const [element, setElement] = useState([]);
  const [cards, setCards] = useState([]);
  const [img, setImg] = useState([]);

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/element", {
        headers: { Authorization: " Rs33eHODvLCOWzaL" },
      })
      .then((res) => {
        setElement(res.data.Data);
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    axios
      .get(" https://generateapi.techsnack.online/api/portImg", {
        headers: { Authorization: " Rs33eHODvLCOWzaL" },
      })
      .then((res) => {
        setImg(res.data.Data);
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/elementCard", {
        headers: { Authorization: " Rs33eHODvLCOWzaL" },
      })
      .then((res) => {
        setCards(res.data.Data);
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
                Element
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* ---title & card--- */}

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
              textAlign: { lg: "left", md: "left", xs: "center" },
            }}
          >
            Icon Heading Style
          </Typography>

          <Box>
            <Grid container spacing={2}>
              {element.map((item) => (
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

            <Grid container spacing={2} sx={{ padding: "60px 0px" }}>
              {cards.map((item) => (
                <Grid size={{ xs: 12, md: 4, lg: 4 }}>
                  <Box>
                    <Stack direction="row">
                      <Box
                        sx={{
                          marginRight: "25px",
                          position: "relative",
                          color: "#011938",
                          backgroundColor: "#fff",
                          borderRadius: "20px",
                          alignContent: "center",
                        }}
                      >
                        <Box
                          component="img"
                          src={iconCard[item.icon]}
                          sx={{
                            fontSize: "35px",
                            lineHeight: "35px",
                            color: "#011938",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            width: "60px",
                            height: "60px",
                            borderRadius: "20px",
                            overflow: "hidden",
                          }}
                        ></Box>
                      </Box>

                      <Box>
                        <Typography
                          variant="h2"
                          sx={{
                            fontSize: "20px",
                            lineHeight: "30px",
                            marginBottom: "10px",
                            textAlign: "left",
                          }}
                        >
                          {item.title}
                        </Typography>

                        <Typography
                          variant="body2"
                          sx={{ color: "#666", textAlign: "left" }}
                        >
                          {item.desc}
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>

        {/* --facts--- */}
        <Box sx={{ padding: "0px 24px" }}>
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
            Facts In Digits Style
          </Typography>

          {/* ---development--- */}

          <Grid container spacing={2} sx={{ padding: "20px 0px" }}>
            <Grid size={{ xs: 12, md: 4, lg: 4 }}>
              <Stack
                direction="row"
                spacing={2}
                sx={{
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    backgroundColor: "#3772ff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "90px",
                    width: "90px",
                    color: "#fff",
                    fontSize: "24px",
                    lineHeight: "30px",
                    borderRadius: "50%",
                  }}
                >
                  85%
                </Box>

                <Typography
                  variant="h5"
                  sx={{
                    fontSize: "18px",
                    lineHeight: "26px",
                    color: "#011938",
                    textAlign: "left",
                  }}
                >
                  Countries
                  <br />
                  around the world
                </Typography>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 4, lg: 4 }}>
              <Stack
                direction="row"
                spacing={2}
                sx={{
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    backgroundColor: "#3772ff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "90px",
                    width: "90px",
                    color: "#fff",
                    fontSize: "24px",
                    lineHeight: "30px",
                    borderRadius: "50%",
                  }}
                >
                  70%
                </Box>

                <Typography
                  variant="h5"
                  sx={{
                    fontSize: "18px",
                    lineHeight: "26px",
                    color: "#011938",
                    textAlign: "left",
                  }}
                >
                  Individuals
                  <br />
                  organization
                </Typography>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 4, lg: 4 }}>
              <Stack
                direction="row"
                spacing={2}
                sx={{
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    backgroundColor: "#3772ff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "90px",
                    width: "90px",
                    color: "#fff",
                    fontSize: "24px",
                    lineHeight: "30px",
                    borderRadius: "50%",
                  }}
                >
                  65%
                </Box>

                <Typography
                  variant="h5"
                  sx={{
                    fontSize: "18px",
                    lineHeight: "26px",
                    color: "#011938",
                    textAlign: "left",
                  }}
                >
                  Unique
                  <br />
                  visitors
                </Typography>
              </Stack>
            </Grid>
          </Grid>

          {/* ----facts--- */}

          <Grid container spacing={2} sx={{ padding: "20px 0px" }}>
            <Grid size={{ xs: 12, md: 4, lg: 4 }}>
              <Stack>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: "100px",
                    color: "##001837",
                    textAlign: "left",
                  }}
                >
                  25+
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "#666", textAlign: "left" }}
                >
                  Happy Patient
                </Typography>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 4, lg: 4 }}>
              <Stack>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: "100px",
                    color: "##001837",
                    textAlign: "left",
                  }}
                >
                  14m
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "#666", textAlign: "left" }}
                >
                  Happy Customer
                </Typography>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 4, lg: 4 }}>
              <Stack>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: "100px",
                    color: "##001837",
                    textAlign: "left",
                  }}
                >
                  90+
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "#666", textAlign: "left" }}
                >
                  Happy Lab Staff
                </Typography>
              </Stack>
            </Grid>
          </Grid>
        </Box>

        {/* --progress & accordian--- */}

        <Box sx={{ px: "24px", py: { lg: "80px", md: "50px", xs: "30px" } }}>
          <Grid container spacing={2}>
            {/* ---progress-bar-- */}

            <Grid size={{ xs: 12, md: 12, lg: 6 }}>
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
                Progress Bar
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "25px",
                  paddingTop: "10px",
                }}
              >
                {/* --first-- */}
                <Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography
                      variant="span"
                      sx={{
                        color: "#011938",
                        textAlign: "left",
                        fontSize: "18px",
                        position: "relative",
                        top: "-15px",
                        fontWeight: 600,
                      }}
                    >
                      Attention to detail
                    </Typography>

                    <Typography
                      variant="span"
                      sx={{ color: "#666", position: "relative", top: "-15px" }}
                    >
                      77%
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      height: "100%",
                      borderRadius: "16px",
                      padding: "0px",
                      backgroundColor: "#fff",
                      marginBottom: "10px",
                    }}
                  >
                    <Box
                      sx={{
                        width: "77%",
                        height: "10px",
                        backgroundColor: "#3772ff",
                        borderRadius: "12px",
                        display: "flex",
                      }}
                    ></Box>
                  </Box>
                </Box>

                {/* ---second--- */}
                <Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography
                      variant="span"
                      sx={{
                        color: "#011938",
                        textAlign: "left",
                        fontSize: "18px",
                        position: "relative",
                        top: "-15px",
                        fontWeight: 600,
                      }}
                    >
                      Saftey procedures
                    </Typography>

                    <Typography
                      variant="span"
                      sx={{ color: "#666", position: "relative", top: "-15px" }}
                    >
                      85%
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      height: "100%",
                      borderRadius: "16px",
                      padding: "0px",
                      backgroundColor: "#fff",
                      marginBottom: "10px",
                    }}
                  >
                    <Box
                      sx={{
                        width: "85%",
                        height: "10px",
                        backgroundColor: "#3772ff",
                        borderRadius: "12px",
                        display: "flex",
                      }}
                    ></Box>
                  </Box>
                </Box>

                {/* ---third--- */}
                <Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography
                      variant="span"
                      sx={{
                        color: "#011938",
                        textAlign: "left",
                        fontSize: "18px",
                        position: "relative",
                        top: "-15px",
                        fontWeight: 600,
                      }}
                    >
                      Analytical skills
                    </Typography>

                    <Typography
                      variant="span"
                      sx={{ color: "#666", position: "relative", top: "-15px" }}
                    >
                      98%
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      height: "100%",
                      borderRadius: "16px",
                      padding: "0px",
                      backgroundColor: "#fff",
                      marginBottom: "10px",
                    }}
                  >
                    <Box
                      sx={{
                        width: "98%",
                        height: "10px",
                        backgroundColor: "#3772ff",
                        borderRadius: "12px",
                        display: "flex",
                      }}
                    ></Box>
                  </Box>
                </Box>

                {/* ---forth--- */}
                <Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography
                      variant="span"
                      sx={{
                        color: "#011938",
                        textAlign: "left",
                        fontSize: "18px",
                        position: "relative",
                        top: "-15px",
                        fontWeight: 600,
                      }}
                    >
                      Public speaking
                    </Typography>

                    <Typography
                      variant="span"
                      sx={{ color: "#666", position: "relative", top: "-15px" }}
                    >
                      68%
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      height: "100%",
                      borderRadius: "16px",
                      padding: "0px",
                      backgroundColor: "#fff",
                      marginBottom: "10px",
                    }}
                  >
                    <Box
                      sx={{
                        width: "68%",
                        height: "10px",
                        backgroundColor: "#3772ff",
                        borderRadius: "12px",
                        display: "flex",
                      }}
                    ></Box>
                  </Box>
                </Box>
              </Box>
            </Grid>

            {/* ----accordian--- */}

            <Grid size={{ xs: 12, md: 12, lg: 6 }}>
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
                Accordion style
              </Typography>

              <Accordion
                elevation={0}
                defaultExpanded
                sx={{
                  backgroundColor: "transparent",
                  border: "1px solid #888484ff",
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon style={{ color: "blue" }} />}
                  aria-controls="panel1-content"
                  id="panel1-header"
                >
                  <Typography
                    component="span"
                    sx={{ color: "#011938", fontSize: "17px", fontWeight: 600 }}
                  >
                    How to collect sample from a dead horse?
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ paddingTop: "0px" }}>
                  <Typography sx={{ color: "#666", textAlign: "left" }}>
                    Laboratories used for scientific research take many forms
                    because of the differing requirements of specialists in the
                    various fields of science and engineering. A physics
                    laboratory might contain a particle accelerator or vacuum
                    chamber.
                  </Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                elevation={0}
                sx={{
                  backgroundColor: "transparent",
                  border: "1px solid #888484ff",
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon style={{ color: "blue" }} />}
                  aria-controls="panel2-content"
                  id="panel2-header"
                >
                  <Typography
                    component="span"
                    sx={{ color: "#011938", fontSize: "17px", fontWeight: 600 }}
                  >
                    Do I Have To Leave My Product In The Laboratory?
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ paddingTop: "0px" }}>
                  <Typography sx={{ color: "#666", textAlign: "left" }}>
                    Laboratories used for scientific research take many forms
                    because of the differing requirements of specialists in the
                    various fields of science and engineering. A physics
                    laboratory might contain a particle accelerator or vacuum
                    chamber.
                  </Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                elevation={0}
                sx={{
                  backgroundColor: "transparent",
                  border: "1px solid #888484ff",
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon style={{ color: "blue" }} />}
                  aria-controls="panel2-content"
                  id="panel2-header"
                >
                  <Typography
                    component="span"
                    sx={{ color: "#011938", fontSize: "17px", fontWeight: 600 }}
                  >
                    Can cancer be detected with a blood test?
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ paddingTop: "0px" }}>
                  <Typography sx={{ color: "#666", textAlign: "left" }}>
                    Laboratories used for scientific research take many forms
                    because of the differing requirements of specialists in the
                    various fields of science and engineering. A physics
                    laboratory might contain a particle accelerator or vacuum
                    chamber.
                  </Typography>
                </AccordionDetails>
              </Accordion>
            </Grid>
          </Grid>
        </Box>

        {/* ---portfolio-style--- */}
        <Box sx={{ padding: "0px 24px 50px" }}>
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
            Portfolio style
          </Typography>

          <Slider {...settings}>
            {img.map((item) => (
              <Box key={item._id} sx={{ px: 3 }}>
                <Box
                  component="img"
                  src={portImg[item.img]}
                  sx={{ width: "90%", borderRadius: "20px" }}
                ></Box>
              </Box>
            ))}
          </Slider>
        </Box>
      </Layout>
    </>
  );
};

export default Element;
