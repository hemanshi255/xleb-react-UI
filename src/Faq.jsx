// ===Faq.jsx===

import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import { Grid } from "@mui/material";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Layout from "./Layout";

const Faq = () => {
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
                Faq
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* --qestion--part-1 */}

        <Box sx={{ px: "24px", py: { lg: "80px", md: "50px", xs: "30px" } }}>
          <Chip
            label="About"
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
            }}
          >
            General Questions
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#666",
              marginTop: "25px",
              marginBottom: "30px",
              fontSize: "17px",
            }}
          >
            You will find answers to about our various Laboratory work and Lab's
            service and more. Please feel <br />
            free to contact us if you don't get your question's answer in below.
          </Typography>

          <Grid container spacing={5}>
            {/* ---left--- */}

            <Grid size={{ xs: 12, md: 12, lg: 6 }}>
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
                    01. What Are Laboratory Tests?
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
                    02. What Are The Laboratory Hours?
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
                    03. Can I Request My Own Laboratory Tests?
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
                    04. How Much Time Can I Schedule For Testing?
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

            {/* ---right--- */}

            <Grid size={{ xs: 12, md: 12, lg: 6 }}>
              <Accordion
                defaultExpanded
                elevation={0}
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
                    01. How to collect sample from a dead horse?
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
                    02. How Do You Get A Copy Of Your Lab Results?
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
                    03. What is Chemical Reaction in Acid?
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
                    04. What is the alternative of fuel?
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

        {/* ---question-part-2-- */}

        <Box sx={{ px: "24px", py: { lg: "80px", md: "50px", xs: "30px" } }}>
          <Chip
            label="information"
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
            }}
          >
            Frequently Asked Questions
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#666",
              marginTop: "25px",
              marginBottom: "30px",
              fontSize: "17px",
            }}
          >
            You will find answers to about our various Laboratory work and Lab's
            service and more. Please feel <br />
            free to contact us if you don't get your question's answer in below.
          </Typography>

          <Grid container spacing={2}>
            {/* ---ques--- */}

            <Grid size={{ xs: 12, md: 12, lg: 12 }}>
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
                    01. Do I Have To Leave My Product In The Laboratory?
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
                    02. Do I Need An Appointment To Come To The Laboratory?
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
                    03. Why is a regular health check up important?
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
                    04. Can cancer be detected with a blood test?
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
      </Layout>
    </>
  );
};

export default Faq;
