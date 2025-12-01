// ===home.jsx==

import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import axios from "axios";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Avatar from "@mui/material/Avatar";
import { GiSpellBook } from "react-icons/gi";
import { IoFlaskSharp } from "react-icons/io5";
import { RiBrain2Line } from "react-icons/ri";
import { GiBrain } from "react-icons/gi";
import { GiMaterialsScience } from "react-icons/gi";
import { GiMicroscope } from "react-icons/gi";
import { FaChalkboard } from "react-icons/fa";
import { GiJellyfish } from "react-icons/gi";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import Layout from "./Layout";

const iconMap = {
  mind: <RiBrain2Line />,
  books: <GiSpellBook />,
  flask: <IoFlaskSharp />,
  science: <GiJellyfish />,
  person: <GiBrain />,
  physics: <GiMaterialsScience />,
  microscope: <GiMicroscope />,
  board: <FaChalkboard />,
};

const clients = {
  client1: "testimonial-img-01.jpg",
  client2: "testimonial-img-02.jpg",
  client3: "testimonial-img-03.jpg",
  client4: "testimonial-img-04.jpg",
};

const logos = [
  "client-logo-global-01.png",
  "client-logo-global-02.png",
  "client-logo-global-03.png",
  "client-logo-global-05.png",
  "client-logo-global-06.png",
  "client-logo-global-07.png",
];

const Home = () => {
  const [services, setServices] = useState([]);
  const [showServices, setShowServices] = useState(false);

  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/cards", {
        headers: { Authorization: " Rs33eHODvLCOWzaL" },
      })
      .then((res) => {
        setServices(res.data.Data);
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/clients", {
        headers: { Authorization: " Rs33eHODvLCOWzaL" },
      })
      .then((res) => {
        setReviews(res.data.Data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <Layout>
        {/* ---img-content--- */}

        <Box sx={{ padding: "50px 24px 0px" }}>
          <Box
            sx={{
              position: "relative",
              width: "88%",
              height: { xs: "400px", md: "600px" },
              backgroundImage: "url('bacteria.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "12px",
              overflow: "hidden",
              display: "flex",
              justifyContent: { lg: "left", md: "left", xs: "center" },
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
                sx={{
                  display: "inline-block",
                  fontSize: "12px",
                  bgcolor: "rgba(255,255,255,0.2)",
                  px: 2,
                  py: 0.5,
                  borderRadius: "16px",
                  mb: 2,
                  letterSpacing: "1px",
                }}
              >
                WHERE SCIENCE MEETS PATIENT CARE
              </Typography>

              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  lineHeight: 1.1,
                  fontSize: { xs: "36px", md: "64px" },
                }}
              >
                ADVANCES
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: 500,
                  fontSize: { xs: "22px", md: "36px" },
                  mb: 2,
                }}
              >
                Better Medicine
              </Typography>

              <Typography
                sx={{
                  mb: 3,
                  fontSize: { xs: "14px", md: "16px" },
                }}
              >
                Hire us! We are a professional cleaning company offering
                services.
              </Typography>

              <Link to="/ourservice">
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: "#fff",
                    color: "#000",
                    textTransform: "none",
                    fontWeight: 600,
                    px: 3,
                    py: 1,
                    borderRadius: "30px",
                    "&:hover": { backgroundColor: "#f0f0f0" },
                  }}
                >
                  Our Services
                </Button>
              </Link>
            </Box>
          </Box>
        </Box>

        {/* ---who we are-section--- */}

        <Grid
          container
          spacing={2}
          sx={{
            alignItems: "center",
            px: "15px",
            py: { lg: "80px", md: "50px", xs: "30px" },
          }}
        >
          {/* --left--- */}

          <Grid size={{ xs: 12, md: 6, lg: 6 }}>
            <Box
              component="img"
              src="about-left.jpg"
              sx={{ width: "70%", borderRadius: "70px 0px " }}
            ></Box>
          </Grid>

          {/* --right--- */}

          <Grid size={{ xs: 12, md: 6, lg: 6 }}>
            <Box
              sx={{
                paddingTop: { lg: "55px", md: "50px", xs: "20px" },
                display: "flex",
                flexWrap: "wrap",
                width: "100%",
                justifyContent: {
                  lg: "flex-start",
                  md: "flex-start",
                  xs: "center",
                },
              }}
            >
              {/* ---top-box--- */}
              <Box
                sx={{
                  marginBottom: "10px",
                }}
              >
                <Chip
                  label="who we are"
                  variant="outlined"
                  sx={{
                    lineHeight: "22px",
                    color: "#001837",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    borderColor: "#001837",
                  }}
                />
              </Box>

              <Typography
                variant="h2"
                sx={{
                  fontFamily: "Raleway, sans-serif",
                  color: "#001837",
                  textTransform: "capitalize",
                  fontWeight: 400,
                  lineHeight: { lg: "60px", md: "60px", xs: "40px" },
                  fontSize: { lg: "50px", md: "50px", xs: "40px" },
                  textAlign: { lg: "left", md: "left", xs: "center" },
                }}
              >
                we'll ensure you always gets the best results
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "#666",
                  marginTop: "25px",
                  wordSpacing: 0,
                  marginBottom: "15px",
                  fontSize: "17px",
                  textAlign: "justify",
                }}
              >
                Chemistry Research Documentation Center, a hub exploration &
                discovery in the realm of uncommon & extraordinary chemical
                phenomena. Our clinical pathologists are able seven days a week
                to render diagnoses.
              </Typography>

              <Button
                variant="outlined"
                sx={{
                  borderColor: "#011938",
                  color: "#011938",
                  fontWeight: 600,
                  borderRadius: "50px",
                  padding: "17px 30px",
                  "&:hover": { backgroundColor: "#011938", color: "#fff" },
                }}
              >
                Know More
              </Button>
            </Box>

            {/* ---down-box--- */}

            <Box
              sx={{
                borderStyle: "solid",
                borderColor: "#BBC6D7",
                borderWidth: "1px 0px 0px 0px",
                marginTop: "40px",
                paddingTop: "30px",
              }}
            >
              <Grid
                container
                spacing={2}
                sx={{
                  alignItems: "center",
                }}
              >
                <Grid size={{ xs: 12, md: 6, lg: 6 }}>
                  <Stack
                    direction="row"
                    spacing={2}
                    sx={{
                      alignItems: "center",
                      justifyContent: {
                        lg: "flex-start",
                        md: "flex-start",
                        xs: "center",
                      },
                    }}
                  >
                    {/* --icon-- */}
                    <Box
                      sx={{
                        marginRight: "25px",
                        position: "relative",
                        backgroundColor: "#fff",
                        color: "#000",
                        borderRadius: "20px",
                      }}
                    >
                      <Box
                        sx={{
                          fontSize: "35px",
                          lineHeight: "35px",
                          color: "#000",
                          height: "60px",
                          width: "60px",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          component="img"
                          src="svgviewer-png-output (2).png"
                          sx={{
                            transition: "all o.3s ease-in",
                            height: "35px",
                            width: "35px",
                          }}
                        ></Box>
                      </Box>
                    </Box>

                    {/* --text--- */}
                    <Box>
                      <Typography
                        variant="h2"
                        sx={{
                          fontSize: "20px",
                          lineHeight: "30px",
                          color: "#001837",
                          marginBottom: "10px",
                          textAlign: "left",
                        }}
                      >
                        Medical Research
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{ textAlign: "left", color: "#666" }}
                      >
                        Health research, Referred to as medical research
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>

                <Grid size={{ xs: 12, md: 6, lg: 6 }}>
                  <Stack
                    direction="row"
                    spacing={2}
                    sx={{
                      alignItems: "center",
                      justifyContent: {
                        lg: "flex-start",
                        md: "flex-start",
                        xs: "center",
                      },
                    }}
                  >
                    {/* --icon-- */}
                    <Box
                      sx={{
                        marginRight: "25px",
                        position: "relative",
                        backgroundColor: "#fff",
                        color: "#000",
                        borderRadius: "20px",
                      }}
                    >
                      <Box
                        sx={{
                          fontSize: "35px",
                          lineHeight: "35px",
                          color: "#000",
                          height: "60px",
                          width: "60px",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          component="img"
                          src="svgviewer-png-output (3).png"
                          sx={{
                            transition: "all o.3s ease-in",
                            height: "35px",
                            width: "35px",
                          }}
                        ></Box>
                      </Box>
                    </Box>

                    {/* --text--- */}
                    <Box>
                      <Typography
                        variant="h2"
                        sx={{
                          fontSize: "20px",
                          lineHeight: "30px",
                          color: "#001837",
                          marginBottom: "10px",
                          textAlign: "left",
                        }}
                      >
                        Accurate Analysis
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{ textAlign: "left", color: "#666" }}
                      >
                        Accurate Analysis is an asbestos testing laboratory.
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>

        {/* --labs-- */}

        <Box sx={{ padding: "0px 24px" }}>
          <Box
            sx={{
              background: "#001837",
              color: "#fff",
              px: 2,
              py: 6,
              mt: 2,
              borderRadius: "20px",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {/* AUTO SLIDER */}
            <Box
              sx={{
                display: "flex",
                gap: 4,
                whiteSpace: "nowrap",
                animation: "scroll 18s linear infinite",
              }}
            >
              {[...logos, ...logos].map((src, index) => (
                <Box
                  key={index}
                  sx={{
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Box
                    component="img"
                    src={src}
                    sx={{
                      width: { xs: "120px", md: "150px", lg: "180px" },
                      height: "auto",
                      opacity: 0.9,
                      transition: "0.3s",
                      "&:hover": { opacity: 1 },
                    }}
                  />
                </Box>
              ))}
            </Box>

            {/* KEYFRAMES */}
            <style>
              {`
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
          `}
            </style>
          </Box>
        </Box>

        {/* ---our services--- */}

        <Box
          sx={{
            px: "15px",
            py: { lg: "80px", md: "50px", xs: "30px" },
            textAlign: { lg: "left", md: "left", xs: "center" },
          }}
        >
          <Chip
            label="our services"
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
              textAlign: { lg: "left", md: "left", xs: "center" },
              fontSize: { lg: "50px", md: "45px", xs: "30px" },
            }}
          >
            We work many fields to clean
            <br />
            your surrounding area
          </Typography>

          <Button
            variant="contained"
            sx={{ marginBottom: "10px" }}
            onClick={() => setShowServices(!showServices)}
          >
            {showServices ? "Hide Services" : "Show Services"}
          </Button>

          {/* --service-card--- */}
          {showServices && (
            <Grid container spacing={3} justifyContent={"center"}>
              {services.map((item) => (
                <Grid key={item._id} size={{ xs: 12, md: 6, lg: 3 }}>
                  <Card
                    sx={{
                      borderRadius: "12px",
                      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                      },
                    }}
                  >
                    <CardContent>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: "bold",
                          mb: 1,
                          color: "#001A35",
                          textTransform: "capitalize",
                        }}
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        sx={{
                          color: "#666",
                          fontSize: "16px",
                          lineHeight: 1.6,
                          marginBottom: "10px",
                        }}
                      >
                        {item.desc}
                      </Typography>
                      <Avatar
                        sx={{
                          backgroundColor: "#f5f8ff",
                          color: "#3772ff",
                          width: 60,
                          height: 60,
                          mb: 2,
                          mx: "auto",
                        }}
                      >
                        {iconMap[item.icon]}
                      </Avatar>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Box>

        {/* ---our progress--- */}

        <Box sx={{ padding: "0px 24px" }}>
          <Box
            sx={{
              background: "#001837",
              color: "#fff",
              px: 2,
              paddingBottom: "60px",
              paddingTop: "60px",
              mt: 2,
              textAlign: "center",
              borderRadius: "20px",
            }}
          >
            <Grid container spacing={2} sx={{ alignItems: "center" }}>
              {/* --left--- */}

              <Grid size={{ xs: 12, md: 6, lg: 6 }}>
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: {
                      lg: "flex-start",
                      md: "flex-start",
                      xs: "center",
                    },
                    width: "100%",
                  }}
                >
                  {/* ---top-box--- */}
                  <Box
                    sx={{
                      marginBottom: "10px",
                    }}
                  >
                    <Chip
                      label="Our progress"
                      variant="outlined"
                      sx={{
                        lineHeight: "22px",
                        color: "#fff",
                        textTransform: "uppercase",
                        fontWeight: 700,
                        borderColor: "#fff",
                      }}
                    />
                  </Box>

                  <Typography
                    variant="h2"
                    sx={{
                      fontFamily: "Raleway, sans-serif",
                      color: "#fff",
                      textTransform: "capitalize",
                      fontWeight: 400,
                      lineHeight: { lg: "60px", md: "60px", xs: "40px" },
                      fontSize: { lg: "50px", md: "50px", xs: "40px" },
                      textAlign: { lg: "left", md: "left", xs: "center" },
                    }}
                  >
                    Building Positive & Safe Patient Focused Culture.
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      color: "#666",
                      marginTop: "25px",
                      marginBottom: "15px",
                      fontSize: "17px",
                      textAlign: "justify",
                    }}
                  >
                    At Laboratory, we provide a wide range of diagnostic
                    services ranging from complete health check-up packages for
                    citizens & corporates to super-specialty tests like
                    Oncology, Neurology, Gynecology, Nephrology and many more.
                  </Typography>

                  <Button
                    variant="outlined"
                    sx={{
                      borderColor: "#011938",
                      color: "#011938",
                      fontWeight: 600,
                      borderRadius: "50px",
                      padding: "17px 30px",
                      "&:hover": { backgroundColor: "#011938", color: "#fff" },
                    }}
                  >
                    Know More
                  </Button>
                </Box>

                {/* ---down-box--- */}

                <Box
                  sx={{
                    borderStyle: "solid",
                    borderColor: "#BBC6D7",
                    borderWidth: "1px 0px 0px 0px",
                    marginTop: "40px",
                    paddingTop: "30px",
                  }}
                >
                  <Grid
                    container
                    spacing={2}
                    sx={{
                      alignItems: "center",
                    }}
                  >
                    <Grid size={{ xs: 12, md: 6, lg: 6 }}>
                      <Stack
                        direction="row"
                        spacing={2}
                        sx={{
                          alignItems: "center",
                          justifyContent: {
                            lg: "flex-start",
                            md: "flex-start",
                            xs: "center",
                          },
                        }}
                      >
                        <Box
                          sx={{
                            backgroundColor: "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            height: "90px",
                            width: "90px",
                            color: "#011938",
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
                            color: "#fff",
                          }}
                        >
                          Technologies
                          <br />
                          Developed
                        </Typography>
                      </Stack>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6, lg: 6 }}>
                      <Stack
                        direction="row"
                        spacing={2}
                        sx={{
                          alignItems: "center",
                          justifyContent: {
                            lg: "flex-start",
                            md: "flex-start",
                            xs: "center",
                          },
                        }}
                      >
                        <Box
                          sx={{
                            backgroundColor: "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            height: "90px",
                            width: "90px",
                            color: "#011938",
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
                            color: "#fff",
                          }}
                        >
                          High-End
                          <br />
                          Technologies
                        </Typography>
                      </Stack>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>

              {/* --right--- */}

              <Grid size={{ xs: 12, md: 6, lg: 6 }}>
                <Box
                  component="img"
                  src="lab-bottel.png"
                  sx={{ width: "70%", borderRadius: "70px 0px 70px 0px " }}
                ></Box>
              </Grid>
            </Grid>
          </Box>
        </Box>

        {/* ---client-review--- */}

        <Box
          sx={{
            px: "15px",
            py: { lg: "80px", md: "50px", xs: "30px" },
            textAlign: { lg: "left", md: "left", xs: "center" },
            overflowX: "hidden",
          }}
        >
          <Chip
            label="client review"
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
            Trusted by thousands of <br /> people & companies.
          </Typography>

          <Grid container spacing={2}>
            {reviews.map((item) => (
              <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                <Card
                  sx={{
                    borderRadius: "12px",
                    padding: "15px",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                    },
                  }}
                >
                  <FormatQuoteIcon
                    sx={{
                      fontSize: 40,
                      color: "#3772ff",
                      position: "absolute",
                      top: 25,
                      left: 25,
                    }}
                  />

                  <Typography
                    sx={{
                      fontSize: "18px",
                      color: "#5c6370",
                      lineHeight: "28px",
                      fontStyle: "italic",
                      mt: 4,
                    }}
                  >
                    “{item.desc}”
                  </Typography>

                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={2}
                    sx={{ mt: 4 }}
                  >
                    <Box
                      component="img"
                      src={clients[item.img]}
                      alt={item.name}
                      sx={{
                        height: "70px",
                        width: "70px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: "3px solid #e0e0e0",
                      }}
                    />

                    <Box sx={{ textAlign: "left" }}>
                      <Typography
                        sx={{
                          color: "#001837",
                          fontWeight: "bold",
                          textTransform: "capitalize",
                          fontSize: "18px",
                        }}
                      >
                        {item.name}
                      </Typography>

                      <Typography sx={{ color: "#6b7280", fontSize: "16px" }}>
                        {item.occupation}
                      </Typography>
                    </Box>
                  </Stack>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Layout>
    </>
  );
};

export default Home;
