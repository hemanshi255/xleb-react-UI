// ===footer.jsx==

import React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { Field, Form, Formik } from "formik";
import Button from "@mui/material/Button";
import { FaArrowRightLong } from "react-icons/fa6";
import { Container, IconButton, Link } from "@mui/material";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { LuPhoneCall } from "react-icons/lu";
import { MdOutlineEmail } from "react-icons/md";
import Divider from "@mui/material/Divider";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import Stack from "@mui/material/Stack";

const Footer = () => {
  return (
    <>
      <Box sx={{ padding: "0px 24px" }}>
        <Box
          sx={{
            background: "#001837",
            color: "#fff",
            px: 2,
            py: { lg: "80px", md: "50px", xs: "30px" },
            paddingTop: "100px",
            mt: 2,
            textAlign: "center",
            borderRadius: "20px",
            backgroundImage: "url('footer-pattern.png')",
            backgroundSize: "auto",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "scroll",
            backgroundPositionX: "left",
            backgroundPositionY: "bottom",
          }}
        >
          {/* --top-content--- */}
          <Box>
            <Container maxWidth="xl">
              <Grid container spacing={3}>
                {/* ---logo-- */}

                <Grid
                  size={{ xs: 12, md: 12, lg: 3 }}
                  sx={{ alignItems: "center" }}
                >
                  <Box
                    sx={{ textAlign: { lg: "left", md: "left", xs: "left" } }}
                  >
                    <Box
                      variant="img"
                      component="img"
                      sx={{ width: { lg: "20%", md: "10%", xs: "15%" } }}
                      src="footer-logo.svg"
                    ></Box>
                  </Box>
                </Grid>

                {/* ---newsletter--- */}

                <Grid size={{ xs: 12, md: 12, lg: 9 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: { lg: "row", md: "row", xs: "column" },
                      gap: { lg: "0px", md: "0px", xs: "10px" },
                      justifyContent: "flex-start",
                      paddingBottom: "40px",
                      borderBottom: "1px solid rgba(255,255,255,0.15)",
                    }}
                  >
                    <Typography
                      variant="h3"
                      sx={{
                        fontSize: { lg: "40px", md: "35px", xs: "28px" },
                        lineHeight: "50px",
                        paddingRight: { lg: "80px", md: "80px", xs: "0px" },
                        fontWeight: 600,
                        textAlign: { lg: "left", md: "left", xs: "left" },
                      }}
                    >
                      Subscribe to Our Newletter
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        flexDirection: {
                          lg: "row",
                          md: "row",
                          xs: "column",
                        },
                        justifyContent: "center",
                        gap: { xs: "10px", md: "0px" },
                        width: "100%",
                      }}
                    >
                      <Formik>
                        <Form
                          style={{
                            width: "100%",
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "10px",
                            flexWrap: "wrap",
                          }}
                        >
                          <Field
                            name="email"
                            placeholder="Enter Your Email Address"
                            style={{
                              flex: 1,
                              height: "65px",
                              paddingLeft: "38px",
                              color: "#011938",
                              backgroundColor: "#fff",
                              borderRadius: "40px",
                              fontSize: "15px",
                              border: "none",
                              outline: "none",
                            }}
                          ></Field>

                          <Button
                            sx={{
                              height: "65px",
                              borderRadius: "40px",
                              color: "#fff",
                              backgroundColor: "#3772ff",
                              transition: "all .4s ease-in",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              padding: "12px 35px",
                              width: { xs: "100%", sm: "100%", md: "auto" },
                              mt: { xs: 1, sm: 1, md: 0 },
                            }}
                          >
                            <Typography component="span" variant="span">
                              Subscribe Now
                            </Typography>
                            <Typography
                              component="span"
                              variant="span"
                              sx={{
                                display: "flex",
                                flexDirection: "row",
                                justifyContent: "center",
                                gap: "5px",
                                ml: "5px",
                              }}
                            >
                              <FaArrowRightLong />
                            </Typography>
                          </Button>
                        </Form>
                      </Formik>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </Container>
          </Box>

          {/* ---down-content--- */}
          <Box sx={{ paddingBottom: { lg: "100px", md: "80px", xs: "50px" } }}>
            <Container maxWidth="xl">
              <Grid container spacing={3}>
                {/* ---social-media icon--- */}

                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: {
                        lg: "flex-start",
                        md: "flex-start",
                        xs: "flex-start",
                      },
                      gap: 2,
                      paddingTop: { lg: "65px", md: "55px", xs: "30px" },
                      fontSize: "18px",
                      lineHeight: "26px",
                    }}
                  >
                    <FaFacebookF />
                    <FaInstagram />
                    <FaLinkedinIn />
                    <FaTwitter />
                  </Box>
                </Grid>

                {/* ---links--- */}

                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                  <Box
                    sx={{
                      paddingTop: { lg: "65px", md: "55px", xs: "30px" },
                      fontSize: "16px",
                      lineHeight: "26px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: {
                        lg: "flex-start",
                        md: "flex-start",
                        xs: "flex-start",
                      },
                    }}
                  >
                    <Typography
                      variant="h2"
                      sx={{
                        fontSize: "20px",
                        fontWeight: 600,
                        lineHeight: "30px",
                        color: "#fff",
                        textTransform: "capitalize",
                        marginBottom: "15px",
                        textAlign: { lg: "left", md: "left", xs: "left" },
                      }}
                    >
                      Useful Link
                    </Typography>
                    <List
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        padding: "0px",
                      }}
                    >
                      <ListItem
                        sx={{
                          padding: "0px 0px 10px 0px",
                          width: "50%",
                          lineHeight: "20px",
                          justifyContent: {
                            lg: "flex-start",
                            md: "flex-start",
                            xs: "flex-start",
                          },
                        }}
                      >
                        <Link
                          href="/"
                          underline="none"
                          sx={{ color: "#abc6e9" }}
                        >
                          Home
                        </Link>
                      </ListItem>
                      <ListItem
                        sx={{
                          padding: "0px 0px 10px 0px",
                          width: "50%",
                          lineHeight: "20px",
                          justifyContent: {
                            lg: "flex-start",
                            md: "flex-start",
                            xs: "flex-start",
                          },
                        }}
                      >
                        <Link
                          href="/aboutus"
                          underline="none"
                          sx={{ color: "#abc6e9" }}
                        >
                          About
                        </Link>
                      </ListItem>
                      <ListItem
                        sx={{
                          padding: "0px 0px 10px 0px",
                          width: "50%",
                          lineHeight: "20px",
                          justifyContent: {
                            lg: "flex-start",
                            md: "flex-start",
                            xs: "flex-start",
                          },
                        }}
                      >
                        <Link
                          href="/service"
                          underline="none"
                          sx={{ color: "#abc6e9" }}
                        >
                          Service
                        </Link>
                      </ListItem>
                      <ListItem
                        sx={{
                          padding: "0px 0px 10px 0px",
                          width: "50%",
                          lineHeight: "20px",
                          justifyContent: {
                            lg: "flex-start",
                            md: "flex-start",
                            xs: "flex-start",
                          },
                        }}
                      >
                        <Link
                          href=""
                          underline="none"
                          sx={{ color: "#abc6e9" }}
                        >
                          Pricing
                        </Link>
                      </ListItem>
                      <ListItem
                        sx={{
                          padding: "0px 0px 10px 0px",
                          width: "50%",
                          lineHeight: "20px",
                          justifyContent: {
                            lg: "flex-start",
                            md: "flex-start",
                            xs: "flex-start",
                          },
                        }}
                      >
                        <Link
                          href="/blogmasonryview"
                          underline="none"
                          sx={{ color: "#abc6e9" }}
                        >
                          Blog
                        </Link>
                      </ListItem>
                      <ListItem
                        sx={{
                          padding: "0px 0px 10px 0px",
                          width: "50%",
                          lineHeight: "20px",
                          justifyContent: {
                            lg: "flex-start",
                            md: "flex-start",
                            xs: "flex-start",
                          },
                        }}
                      >
                        <Link
                          href="/contact"
                          underline="none"
                          sx={{ color: "#abc6e9" }}
                        >
                          Contact
                        </Link>
                      </ListItem>
                    </List>
                  </Box>
                </Grid>

                {/* ---time--- */}

                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                  <Box
                    sx={{
                      paddingTop: { lg: "65px", md: "55px", xs: "30px" },
                      fontSize: "16px",
                      lineHeight: "26px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: {
                        lg: "flex-start",
                        md: "flex-start",
                        xs: "flex-start",
                      },
                    }}
                  >
                    <Typography
                      variant="h2"
                      sx={{
                        fontSize: "20px",
                        fontWeight: 600,
                        lineHeight: "30px",
                        color: "#fff",
                        textTransform: "capitalize",
                        marginBottom: "15px",
                        textAlign: { lg: "left", md: "left", xs: "left" },
                      }}
                    >
                      Working Time
                    </Typography>
                    <List
                      sx={{
                        margin: "0px",
                        padding: "0px",
                      }}
                    >
                      <ListItem
                        sx={{
                          padding: "0px 0px 10px 0px",
                          lineHeight: "20px",
                        }}
                      >
                        <ListItemText
                          primary="Mon - Fri: 9.00am - 5.00pm"
                          sx={{
                            color: "#abc6e9",
                            fontWeight: 400,
                            fontSize: "15px",
                            lineHeight: "20px",
                          }}
                        />
                      </ListItem>
                      <ListItem
                        sx={{
                          padding: "0px 0px 10px 0px",
                          lineHeight: "20px",
                        }}
                      >
                        <ListItemText
                          primary="Saturday: 10.00am - 6.00pm"
                          sx={{
                            color: "#abc6e9",
                            fontWeight: 400,
                            fontSize: "15px",
                            lineHeight: "20px",
                          }}
                        />
                      </ListItem>
                      <ListItem
                        sx={{
                          padding: "0px 0px 10px 0px",
                          lineHeight: "20px",
                        }}
                      >
                        <ListItemText
                          primary="Sunday Closed"
                          sx={{
                            color: "#abc6e9",
                            fontWeight: 400,
                            fontSize: "15px",
                            lineHeight: "20px",
                          }}
                        />
                      </ListItem>
                    </List>
                  </Box>
                </Grid>

                {/* ---contact-- */}

                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                  <Box
                    sx={{
                      paddingTop: { lg: "65px", md: "55px", xs: "30px" },
                      fontSize: "16px",
                      lineHeight: "26px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: {
                        lg: "flex-start",
                        md: "flex-start",
                        xs: "flex-start",
                      },
                    }}
                  >
                    <Typography
                      variant="h2"
                      sx={{
                        fontSize: "20px",
                        fontWeight: 600,
                        lineHeight: "30px",
                        color: "#fff",
                        textTransform: "capitalize",
                        marginBottom: "15px",
                        textAlign: { lg: "left", md: "left", xs: "left" },
                      }}
                    >
                      Say Hello
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid size={12}>
                        <Stack
                          spacing={2}
                          direction="row"
                          sx={{
                            fontSize: "22px",
                            fontWeight: 600,
                            padding: "10px 0px 0px 0px",
                            justifyContent: {
                              lg: "flex-start",
                              md: "flex-start",
                              xs: "flex-start",
                            },
                          }}
                        >
                          <MdOutlineEmail />
                          <Typography variant="body2" sx={{ fontSize: "17px" }}>
                            no-reply@pbminfotech.com
                          </Typography>
                        </Stack>
                      </Grid>

                      <Grid size={12}>
                        <Stack
                          spacing={2}
                          direction="row"
                          sx={{
                            fontSize: "22px",
                            fontWeight: 600,
                            padding: "10px 0px 0px 0px",
                            justifyContent: {
                              lg: "flex-start",
                              md: "flex-start",
                              xs: "flex-start",
                            },
                          }}
                        >
                          <LuPhoneCall />
                          <Typography variant="body2" sx={{ fontSize: "17px" }}>
                            +1 800 123 456 789
                          </Typography>
                        </Stack>
                      </Grid>
                    </Grid>
                  </Box>
                </Grid>
              </Grid>
            </Container>
          </Box>

          {/* ---copyright-section-- */}
          <Box
            sx={{
              position: "relative",
              zIndex: "1",
              backgroundColor: "transparent",
            }}
          >
            <Container maxWidth="xl">
              <Box
                sx={{
                  padding: "20px 35px",
                  borderRadius: "30px 30px 0px 0px",
                  backgroundColor: "#fff",
                }}
              >
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, md: 6, lg: 6 }}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#666",
                        textAlign: { lg: "left", md: "left", xs: "center" },
                      }}
                    >
                      {" "}
                      Copyright © 2024 xleb All Rights Reserved.
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6, lg: 6 }}>
                    <Stack
                      direction="row"
                      divider={<Divider orientation="vertical" flexItem />}
                      spacing={2}
                      sx={{
                        alignItems: "center",
                        justifyContent: {
                          lg: "flex-end",
                          md: "flex-end",
                          xs: "center",
                        },
                      }}
                    >
                      <Link underline="none" href="" sx={{ color: "#666" }}>
                        Privacy Policy
                      </Link>
                      <Link underline="none" href="" sx={{ color: "#666" }}>
                        Term And Condition
                      </Link>
                      <Link underline="none" href="" sx={{ color: "#666" }}>
                        FAQ
                      </Link>
                    </Stack>
                  </Grid>
                </Grid>
              </Box>
            </Container>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default Footer;
