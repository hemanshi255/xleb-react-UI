// ====ElemntalAna.jsx===

import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Grid } from "@mui/material";
import Stack from "@mui/material/Stack";
import { TbFlask2 } from "react-icons/tb";
import { Link } from "react-router-dom";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import { VscFilePdf } from "react-icons/vsc";
import { GoDownload } from "react-icons/go";
import { BsFiletypeDoc } from "react-icons/bs";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Layout from "./Layout";
import Sidebar from "./Sidebar";

const ElementalAna = () => {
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
              backgroundImage: "url('titlebar-service (1).jpg')",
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
              sx={{ position: "relative", color: "#fff", maxWidth: "800px" }}
            >
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  lineHeight: 1.1,
                  fontSize: { xs: "36px", md: "64px" },
                }}
              >
                Elemental Analysis
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* ---content--- */}

        <Box sx={{ px: "24px", py: { lg: "80px", md: "50px", xs: "30px" } }}>
          <Grid container spacing={3}>
            {/* ----left---- */}

            <Grid size={{ xs: 12, md: 3, lg: 3 }}>
              <Stack spacing={5}>
                {/* ---list--- */}

                <Box
                  sx={{
                    backgroundColor: "transparent",
                    padding: "30px",
                    borderRadius: "30px",
                    border: "1px solid #01193833",
                    marginBottom: "45px",
                  }}
                >
                  {/* Heading */}
                  <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                    <TbFlask2
                      style={{ width: 30, height: 30, mr: 1, color: "#3772ff" }}
                    />
                    <Typography
                      sx={{
                        fontSize: "22px",
                        fontWeight: 700,
                        color: "#071a34",
                      }}
                    >
                      Our Service
                    </Typography>
                  </Box>

                  {/* ---list--- */}

                  <Sidebar active="elemental"></Sidebar>
                </Box>

                {/* ---img--- */}

                <Box
                  sx={{
                    backgroundImage: "url('ads-bg.png')",
                    padding: "0px",
                    position: "relative",
                    overflow: "hidden",
                    border: "none",
                    backgroundColor: "#011938",
                    marginBottom: "45px",
                    borderRadius: "30px",
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat",
                    backgroundPositionX: "center",
                    backgroundPositionY: "center",
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      overflow: "hidden",
                      textAlign: "center",
                      padding: "120px 30px",
                      borderRadius: "30px",
                      zIndex: 1,
                    }}
                  >
                    <Chip
                      label="Call 123 234-567-890"
                      variant="outlined"
                      sx={{ color: "#fff", marginBottom: "20px" }}
                    />

                    <Typography
                      variant="h4"
                      sx={{
                        fontSize: "34px",
                        lineHeight: "34px",
                        color: "#3772ff",
                      }}
                    >
                      Let’s Research
                    </Typography>

                    <Typography
                      variant="h3"
                      sx={{ fontSize: "40px", color: "#fff" }}
                    >
                      More Science
                    </Typography>

                    <Button
                      variant="contained"
                      sx={{
                        marginTop: "30px",
                        borderRadius: "50px",
                        padding: "16px 30px ",
                        backgroundColor: "#3772ff",
                      }}
                    >
                      Contact us Now
                    </Button>
                  </Box>
                </Box>

                {/* ---content--- */}

                <Box
                  sx={{
                    border: "none",
                    backgroundColor: "#fff",
                    padding: "30px",
                    borderRadius: "30px",
                  }}
                >
                  {/* Heading */}
                  <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                    <TbFlask2
                      style={{ width: 30, height: 30, mr: 1, color: "#3772ff" }}
                    />
                    <Typography
                      sx={{
                        fontSize: "22px",
                        fontWeight: 700,
                        color: "#071a34",
                      }}
                    >
                      Company profile
                    </Typography>
                  </Box>

                  {/* ---download--- */}

                  <Box sx={{ paddingTop: "10px" }}>
                    <Box
                      sx={{
                        paddingBottom: "20px",
                        marginBottom: "20px",
                        borderBottom: "1px solid #01193826",
                      }}
                    >
                      <Link href="">
                        <Stack direction="row" justifyContent={"space-between"}>
                          <Stack
                            direction="row"
                            justifyContent={"space-between"}
                            alignItems={"center"}
                          >
                            <VscFilePdf
                              style={{ fontSize: "40px", color: "#3772ff" }}
                            />

                            <Box sx={{ paddingLeft: "15px" }}>
                              <Typography
                                variant="h3"
                                sx={{
                                  fontSize: "14px",
                                  marginBottom: "-2px",
                                  color: "#011938",
                                  textDecoration: "none",
                                }}
                              >
                                Document of Business
                              </Typography>

                              <Typography
                                variant="span"
                                sx={{
                                  color: "#666",
                                  fontSize: "14px",
                                  textDecoration: "none",
                                  textAlign: "left",
                                }}
                              >
                                Brouchers
                              </Typography>
                            </Box>
                          </Stack>

                          <GoDownload
                            style={{ fontSize: "26px", color: "#011938" }}
                          />
                        </Stack>
                      </Link>
                    </Box>

                    <Box>
                      <Link href="">
                        <Stack direction="row" justifyContent={"space-between"}>
                          <Stack
                            direction="row"
                            justifyContent={"space-between"}
                            alignItems={"center"}
                          >
                            <BsFiletypeDoc
                              style={{ fontSize: "40px", color: "#3772ff" }}
                            />

                            <Box sx={{ paddingLeft: "15px" }}>
                              <Typography
                                variant="h3"
                                sx={{
                                  fontSize: "14px",
                                  marginBottom: "-2px",
                                  color: "#011938",
                                  textDecoration: "none",
                                }}
                              >
                                Download word file
                              </Typography>

                              <Typography
                                variant="span"
                                sx={{
                                  color: "#666",
                                  fontSize: "14px",
                                  textDecoration: "none",
                                  textAlign: "left",
                                }}
                              >
                                Brouchers
                              </Typography>
                            </Box>
                          </Stack>

                          <GoDownload
                            style={{ fontSize: "26px", color: "#011938" }}
                          />
                        </Stack>
                      </Link>
                    </Box>
                  </Box>
                </Box>
              </Stack>
            </Grid>

            {/* ---right--- */}

            <Grid size={{ xs: 12, md: 9, lg: 9 }}>
              <Box sx={{ paddingLeft: { lg: "36px", md: "0px", xs: "0px" } }}>
                <Stack spacing={5}>
                  {/* ---img-- */}

                  <Box
                    component="img"
                    src="service-img-01.jpg"
                    sx={{
                      width: "100%",
                      marginBottom: "50px",
                      borderRadius: "30px",
                    }}
                  ></Box>

                  {/* ---text-content--- */}

                  <Box>
                    <Typography
                      variant="h3"
                      sx={{
                        fontSize: "36px",
                        color: "#001837",
                        marginBottom: "20px",
                        textAlign: "left",
                        fontWeight: 600,
                      }}
                    >
                      Lab used for Scientific Research take many forms
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: "#6a7391",
                        fontSize: "17px",
                        textAlign: "left",
                      }}
                    >
                      Me are pleased to introduce ourselves as the leading
                      manufacturers of Laminar Air Flow Cabinets, Biological
                      Safety Cabinets, Clean Air to Tents, Weighing & Sampling{" "}
                      <Typography variant="span" sx={{ color: "#011938" }}>
                        Lab believe in services system
                      </Typography>
                      for Atomic Absorption Spectrophotometer Inductive Coupled
                      Plasma toward Spectrophotometer, we are based at Vadodara
                      in Gujarat state of India and are in business since 1998.
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        marginTop: "20px",
                        color: "#6a7391",
                        fontSize: "17px",
                        textAlign: "left",
                      }}
                    >
                      Our marketing professionals are trained to provide the
                      best possible customer satisfaction. Continuous training
                      and a high level of freedom We strongly believe that{" "}
                      <Typography variant="span" sx={{ color: "#011938" }}>
                        Modern Laboratory Concept
                      </Typography>
                      carries great deal of importance in designing and hence
                      our professional designers would be assist in making the
                      products more ecofriendly and as per its ergonomics. Our
                      all Clean room products are supplied with onsite
                      validation. The same is done using the calibrated
                      instruments more ecofriendly and as per its ergonomics.
                    </Typography>
                  </Box>

                  {/* ---img+text--- */}

                  <Box sx={{ marginTop: "40px" }}>
                    <Grid container spacing={4} alignItems="center">
                      {/* --- LEFT IMAGE --- */}
                      <Grid size={{ xs: 12, md: 12, lg: 6 }}>
                        <Box
                          component="img"
                          src="service-single.jpg"
                          sx={{
                            width: "100%",
                            borderRadius: "30px",
                            objectFit: "cover",
                          }}
                        />
                      </Grid>

                      {/* --- RIGHT TEXT CONTENT --- */}
                      <Grid size={{ xs: 12, md: 12, lg: 6 }}>
                        <Stack spacing={3}>
                          <Typography
                            sx={{
                              fontSize: { xs: "28px", md: "36px" },
                              fontWeight: 700,
                              textTransform: "capitalize",
                              color: "#001639",
                              textAlign: {
                                lg: "left",
                                md: "center",
                                xs: "center",
                              },
                            }}
                          >
                            Benefits of research
                          </Typography>

                          <Typography
                            sx={{
                              color: "#6a7391",
                              fontSize: "17px",
                              lineHeight: "20px",
                              textAlign: "left",
                            }}
                          >
                            Must explain to you how all this mistaken idea of
                            denouncing works pleasure and praising uts pain was
                            born and I will gives you a itself completed account
                            of the system.
                          </Typography>

                          {/* --- BULLET LIST --- */}
                          <Stack spacing={2}>
                            {[
                              "Wear a lab coat, gloves, eye protection, and long pants that",
                              "Don't leave lit Bunsen burners unattended, and turn off",
                              "Don't put chemical you need Properly dispose of chemicals.",
                              "Ensure that the floor coved up to the walls and cabinets",
                            ].map((item, i) => (
                              <Stack
                                key={i}
                                direction="row"
                                spacing={2}
                                alignItems="flex-start"
                              >
                                <CheckCircleIcon
                                  sx={{
                                    color: "#3772ff",
                                    fontSize: "22px",
                                    marginTop: "4px",
                                  }}
                                />
                                <Typography
                                  sx={{
                                    color: "#071a34",
                                    fontSize: "16px",
                                    textAlign: "left",
                                  }}
                                >
                                  {item}
                                </Typography>
                              </Stack>
                            ))}
                          </Stack>
                        </Stack>
                      </Grid>
                    </Grid>
                  </Box>

                  {/* ---frequently-asked-que--- */}

                  <Box sx={{ marginTop: "50px" }}>
                    <Typography
                      variant="h3"
                      sx={{
                        fontSize: { xs: "28px", md: "36px" },
                        color: "#001639",
                        textAlign: { lg: "left", md: "center", xs: "center" },
                        fontWeight: 600,
                      }}
                    >
                      Frequently asked questions
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: "#6a7391",
                        textAlign: "left",
                        fontSize: "17px",
                        marginTop: "10px",
                      }}
                    >
                      Consectetur adipisicing elit, sed do eiusmod tempor
                      incididunt ut labore et dolore magna aliqua. Ut enim ad
                      minim veniam, quis nostrud laboris nisi ut aliquip ex ea
                      commodo consequat. fugiat nulla pariatur. Nemo enim ipsam
                      voluptatem quia voluptas voluptatem.
                    </Typography>

                    <Box sx={{ marginTop: "40px" }}>
                      <Accordion defaultExpanded>
                        <AccordionSummary
                          expandIcon={<ExpandMoreIcon />}
                          aria-controls="panel1-content"
                          id="panel1-header"
                        >
                          <Typography
                            component="span"
                            sx={{
                              color: "#011938",
                              fontSize: "16px",
                              fontWeight: 600,
                            }}
                          >
                            01. What is Chemical Reaction in Acid?
                          </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Typography
                            sx={{ textAlign: "left", color: "#6a7391" }}
                          >
                            The master-builders off human happiness no one
                            rejects, ours avoids pleasure itself, because seds
                            is pleasure, but because those who do not know to
                            rationally.
                          </Typography>
                        </AccordionDetails>
                      </Accordion>

                      <Accordion>
                        <AccordionSummary
                          expandIcon={<ExpandMoreIcon />}
                          aria-controls="panel2-content"
                          id="panel2-header"
                        >
                          <Typography
                            component="span"
                            sx={{
                              color: "#011938",
                              fontSize: "16px",
                              fontWeight: 600,
                            }}
                          >
                            02. What is the alternative of fuel?
                          </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Typography
                            sx={{ textAlign: "left", color: "#6a7391" }}
                          >
                            The master-builders off human happiness no one
                            rejects, ours avoids pleasure itself, because seds
                            is pleasure, but because those who do not know to
                            rationally.
                          </Typography>
                        </AccordionDetails>
                      </Accordion>

                      <Accordion>
                        <AccordionSummary
                          expandIcon={<ExpandMoreIcon />}
                          aria-controls="panel2-content"
                          id="panel2-header"
                        >
                          <Typography
                            component="span"
                            sx={{
                              color: "#011938",
                              fontSize: "16px",
                              fontWeight: 600,
                            }}
                          >
                            03. How to collect sample from a dead horse?
                          </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Typography
                            sx={{ textAlign: "left", color: "#6a7391" }}
                          >
                            The master-builders off human happiness no one
                            rejects, ours avoids pleasure itself, because seds
                            is pleasure, but because those who do not know to
                            rationally.
                          </Typography>
                        </AccordionDetails>
                      </Accordion>
                    </Box>
                  </Box>
                </Stack>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Layout>
    </>
  );
};

export default ElementalAna;
