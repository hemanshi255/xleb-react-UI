// ===contact.jsx==

import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import axios from "axios";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Avatar from "@mui/material/Avatar";
import { MdOutlineMailOutline } from "react-icons/md";
import { GrLocation } from "react-icons/gr";
import { LuPhoneCall } from "react-icons/lu";
import { HiMiniCalendarDays } from "react-icons/hi2";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import { Formik, Form, Field } from "formik";
import TextField from "@mui/material/TextField";
import { Paper } from "@mui/material";
import Stack from "@mui/material/Stack";
import Layout from "./Layout";

const icon = {
  email: <MdOutlineMailOutline />,
  location: <GrLocation />,
  call: <LuPhoneCall />,
  days: <HiMiniCalendarDays />,
};

const Contact = () => {
  const [details, setDetails] = useState([]);

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/contacts", {
        headers: { Authorization: " Rs33eHODvLCOWzaL" },
      })
      .then((res) => {
        setDetails(res.data.Data);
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
              backgroundImage: "url('titlebar-contact.jpg')",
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
                Conatct us
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* ---contact-info-- */}

        <Grid
          container
          spacing={2}
          sx={{ padding: "80px 24px" }}
          justifyContent={"center"}
        >
          {details.map((item) => (
            <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item._id}>
              <Card
                elevation={0}
                sx={{
                  borderRadius: "12px",
                  backgroundColor: "transparent",
                  border: "1px solid #0119381a",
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
                    {item.name}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#666",
                      fontSize: "16px",
                      lineHeight: 1.6,
                      marginBottom: "10px",
                    }}
                  >
                    {item.text1}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#666",
                      fontSize: "16px",
                      lineHeight: 1.6,
                      marginBottom: "10px",
                    }}
                  >
                    {item.text2}
                  </Typography>
                  <Avatar
                    sx={{
                      borderRadius: "10px",
                      backgroundColor: "#f5f8ff",
                      color: "#3772ff",
                      width: 70,
                      height: 70,
                      mb: 2,
                      mx: "auto",
                      fontSize: "22px",
                    }}
                  >
                    {icon[item.icon]}
                  </Avatar>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* ---contact-us--- */}

        <Box sx={{ padding: "0px  24px" }}>
          <Grid container spacing={2}>
            {/* --left-side--- */}

            <Grid size={{ xs: 12, md: 12, lg: 5 }}>
              <Box
                sx={{
                  paddingTop: { lg: "55px", md: "50px", xs: "20px" },
                  display: "flex",
                  flexWrap: "wrap",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {/* ---top-box--- */}
                <Box
                  sx={{
                    marginBottom: "10px",
                    textAlign: { lg: "left", md: "left", xs: "center" },
                  }}
                >
                  <Chip
                    label="contact us"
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
                  Happy to Answer All Your Questions
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: "#666",
                    marginTop: "25px",
                    marginBottom: "15px",
                    fontSize: "17px",
                    textAlign: { lg: "left", md: "left", xs: "center" },
                  }}
                >
                  We carefully screen all of our cleaners, so you can rest
                  assured that your home would receive the absolute highest
                  quality of service providing.
                </Typography>

                <Button
                  variant="contained"
                  sx={{
                    color: "#fff",
                    fontWeight: 600,
                    borderRadius: "50px",
                    padding: "17px 30px",
                    alignSelf: { xs: "center", lg: "flex-start" },
                    width: "auto",
                    "&:hover": { backgroundColor: "#011938", color: "#fff" },
                  }}
                >
                  More Details
                </Button>
              </Box>
            </Grid>

            {/* ---right-side--- */}

            <Grid size={{ xs: 12, md: 12, lg: 7 }}>
              <Paper
                elevation={3}
                sx={{
                  p: { xs: 3, md: 6 },
                  borderRadius: "24px",
                  backgroundColor: "#ffffff",
                }}
              >
                {/* Heading */}
                <Typography
                  variant="h4"
                  sx={{
                    color: "#001837",
                    fontWeight: 700,
                    mb: 1,
                    textAlign: { xs: "center", md: "left" },
                  }}
                >
                  Send a message to staff
                </Typography>

                <Typography
                  sx={{
                    color: "#666",
                    mb: 4,
                    fontSize: "16px",
                    textAlign: { xs: "center", md: "left" },
                  }}
                >
                  Your email address will not be published. Required fields are
                  marked *
                </Typography>

                {/* Formik Form */}
                <Formik
                  initialValues={{
                    name: "",
                    email: "",
                    phone: "",
                    subject: "",
                    message: "",
                  }}
                  validate={(values) => {
                    const errors = {};
                    if (!values.name) errors.name = "Required";
                    if (!values.email) errors.email = "Required";
                    if (!values.phone) errors.phone = "Required";
                    if (!values.subject) errors.subject = "Required";
                    if (!values.message) errors.message = "Required";
                    return errors;
                  }}
                  onSubmit={(values, { resetForm }) => {
                    console.log("Submitted Data:", values);
                    resetForm();
                  }}
                >
                  {({ errors, touched }) => (
                    <Form>
                      <Grid container spacing={4} direction={"column"}>
                        {/* Name & Email */}

                        <Grid item xs={12} md={5} lg={5}>
                          <Stack direction="row" spacing={2}>
                            <Field
                              as={TextField}
                              name="name"
                              label="Your Name"
                              fullWidth
                              error={touched.name && !!errors.name}
                              helperText={touched.name && errors.name}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  borderRadius: "30px",
                                },
                              }}
                            />

                            <Field
                              as={TextField}
                              name="email"
                              label="Your Email"
                              fullWidth
                              error={touched.email && !!errors.email}
                              helperText={touched.email && errors.email}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  borderRadius: "30px",
                                },
                              }}
                            />
                          </Stack>
                        </Grid>

                        {/* Phone & Subject */}
                        <Grid item xs={12} md={5} lg={5}>
                          <Stack direction="row" spacing={2}>
                            <Field
                              as={TextField}
                              name="phone"
                              label="Your Phone"
                              fullWidth
                              error={touched.name && !!errors.name}
                              helperText={touched.name && errors.name}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  borderRadius: "30px",
                                },
                              }}
                            />

                            <Field
                              as={TextField}
                              name="subject"
                              label="Subject"
                              fullWidth
                              error={touched.email && !!errors.email}
                              helperText={touched.email && errors.email}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  borderRadius: "30px",
                                },
                              }}
                            />
                          </Stack>
                        </Grid>

                        {/* Message */}
                        <Grid item xs={12} md={12} lg={12}>
                          <Field
                            as={TextField}
                            name="message"
                            label="Message"
                            fullWidth
                            multiline
                            rows={4}
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                borderRadius: "20px",
                              },
                            }}
                          />
                        </Grid>

                        {/* Row 4 - Button */}
                        <Grid item xs={12}>
                          <Button
                            type="submit"
                            variant="contained"
                            sx={{
                              backgroundColor: "#001837",
                              color: "#fff",
                              borderRadius: "50px",
                              px: 4,
                              py: 1.5,
                              fontWeight: 600,
                              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                              "&:hover": { backgroundColor: "#3772ff" },
                            }}
                          >
                            Get Cost Estimate
                          </Button>
                        </Grid>
                      </Grid>
                    </Form>
                  )}
                </Formik>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        {/* ---google map--- */}
        <Box
          sx={{
            height: { xs: "350px", md: "500px" },
            mt: 6,
            padding: "80px 24px",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          <Box
            component="iframe"
            loading="lazy"
            src="https://maps.google.com/maps?q=London%20Eye%2C%20London%2C%20United%20Kingdom&amp;t=m&amp;z=10&amp;output=embed&amp;iwloc=near"
            title="London Eye, London, United Kingdom"
            aria-label="London Eye, London, United Kingdom"
            sx={{
              width: "100%",
              height: "100%",
              border: 0,
            }}
          />
        </Box>
      </Layout>
    </>
  );
};

export default Contact;
