// Header.jsx

import React, { use, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Drawer from "@mui/material/Drawer";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import LoginDialog from "./LoginDialog";
import { Link } from "react-router-dom";
import { FaAngleDown } from "react-icons/fa6";
import { FaAngleUp } from "react-icons/fa6";

import { LuPhoneCall } from "react-icons/lu";
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { IoSearch } from "react-icons/io5";
import { FiShoppingCart } from "react-icons/fi";
import PagesBox from "./PagesBox";
import ServiceBox from "./ServiceBox";
import PortfolioBox from "./PortfolioBox";
import BlogBox from "./BlogBox";

const Header = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [user, setUser] = useState(null);
  const [pageFields, setPageFields] = useState([]);
  const [serviceFields, setServiceFields] = useState([]);
  const [portfolioFields, setPortfolioFields] = useState([]);
  const [blogFields, setBlogFields] = useState([]);

  const toggleDrawer = (open) => {
    setDrawerOpen(open);
  };

  const [openMenu, setOpenMenu] = useState(null);
  let hoverTimeout;

  const handleMouseEnter = (menu) => {
    clearTimeout(hoverTimeout);
    setOpenMenu(menu);
  };

  const handleMouseLeave = () => {
    hoverTimeout = setTimeout(() => {
      setOpenMenu(null);
    }, 300);
  };

  return (
    <>
      <AppBar
        position="static"
        sx={{
          background: "#eaf1ff",
        }}
        elevation={0}
      >
        <Container maxWidth="xl">
          {/* ---top-header--- */}

          <Toolbar
            sx={{
              display: "flex",
              justifyContent: {
                lg: "space-between",
                md: "space-between",
                sm: "center",
                xs: "center",
              },
              px: 0,
              py: { xs: 1, md: 1.2 },
            }}
          >
            {/* left  */}
            <Box
              sx={{
                display: "flex",
                gap: { xs: 1, sm: 2 },
                alignItems: "center",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  gap: { lg: "8px", md: "6px", sm: "6px", xs: "6px" },
                  color: "#000",
                }}
              >
                <IoLocationOutline style={{ color: "#0645c4ff" }} />
                <Typography sx={{ fontSize: "14px" }}>
                  Los Angeles Gournadi, 1230 Bariasl
                </Typography>
              </Stack>

              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  gap: { lg: "8px", md: "6px", sm: "6px", xs: "6px" },
                  color: "#000",
                }}
              >
                <MdOutlineEmail style={{ color: "#0645c4ff" }} />
                <Typography sx={{ fontSize: "14px" }}>
                  no-reply@pbminfotech.com
                </Typography>
              </Stack>

              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  gap: { lg: "8px", md: "6px", sm: "6px", xs: "6px" },
                  color: "#000",
                }}
              >
                <LuPhoneCall style={{ color: "#0645c4ff" }} />
                <Typography sx={{ fontSize: "14px" }}>
                  +(123) 1234-567-8901
                </Typography>
              </Stack>
            </Box>

            {/* right  */}
            <Box
              sx={{
                display: { md: "flex", lg: "flex", sm: "none", xs: "none" },
                alignItems: "center",
              }}
            >
              <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                  sx={{
                    color: "#031841ff",
                    fontSize: "17px",
                    "&:hover": { color: "#3786fdff" },
                  }}
                >
                  <FaFacebookF aria-hidden="true" />
                </Typography>

                <Typography
                  sx={{
                    color: "#031841ff",
                    fontSize: "17px",
                    "&:hover": { color: "#3786fdff" },
                  }}
                >
                  <FaXTwitter aria-hidden="true" />
                </Typography>

                <Typography
                  sx={{
                    color: "#031841ff",
                    fontSize: "17px",
                    "&:hover": { color: "#3786fdff" },
                  }}
                >
                  <FaLinkedinIn aria-hidden="true" />
                </Typography>

                <Typography
                  sx={{
                    color: "#031841ff",
                    fontSize: "17px",
                    "&:hover": { color: "#3786fdff" },
                  }}
                >
                  <FaInstagram aria-hidden="true" />
                </Typography>
              </Stack>
            </Box>
          </Toolbar>

          {/* ---down-header--- */}
          <Toolbar
            sx={{
              display: "flex",
              justifyContent: "space-between",
              px: { xs: 1 },
              backgroundColor: "#fff",
              py: { xs: 1, md: 1.5, sm: 1 },
              borderRadius: "20px",
            }}
          >
            {/* Logo (left) */}
            <Box
              sx={{ textAlign: "left", display: "flex", alignItems: "center" }}
            >
              <Box
                component="img"
                src="logo.svg"
                alt="Company logo"
                sx={{
                  width: { xs: "110px", sm: "100px", md: "150px" },
                }}
              />
            </Box>

            {/* Center nav  */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                gap: 3,
                justifyContent: "center",
                flexGrow: 1,
              }}
            >
              <Link
                to="/"
                style={{
                  color: "#3786fdff",
                  fontWeight: 700,
                  fontSize: "14px",
                  textDecoration: "none",
                }}
              >
                HOME
              </Link>

              <Box
                onMouseEnter={() => handleMouseEnter("pages")}
                onMouseLeave={handleMouseLeave}
                sx={{ position: "relative", cursor: "pointer" }}
              >
                <Link
                  to="#"
                  style={{
                    textDecoration: "none",
                    color: "#000",
                    fontWeight: 700,
                    fontSize: "14px",
                    "&:hover": { color: "#3786fdff" },
                  }}
                >
                  PAGES
                </Link>

                {openMenu === "pages" && (
                  <Box
                    onMouseEnter={() => handleMouseEnter("pages")}
                    onMouseLeave={handleMouseLeave}
                    sx={{
                      position: "absolute",
                      top: "100%",
                      left: 0,
                      zIndex: 10,
                    }}
                  >
                    <PagesBox
                      pageFields={pageFields}
                      setPageFields={setPageFields}
                    />
                  </Box>
                )}
              </Box>

              <Box
                onMouseEnter={() => handleMouseEnter("services")}
                onMouseLeave={handleMouseLeave}
                sx={{ position: "relative", cursor: "pointer" }}
              >
                <Link
                  to="/service"
                  style={{
                    color: "#000",
                    textDecoration: "none",
                    fontWeight: 700,
                    fontSize: "14px",
                    "&:hover": { color: "#3786fdff" },
                  }}
                >
                  SERVICES
                </Link>

                {openMenu === "services" && (
                  <Box
                    onMouseEnter={() => handleMouseEnter("services")}
                    onMouseLeave={handleMouseLeave}
                    sx={{
                      position: "absolute",
                      top: "100%",
                      left: 0,
                      zIndex: 10,
                    }}
                  >
                    <ServiceBox
                      serviceFields={serviceFields}
                      setServiceFields={setServiceFields}
                    ></ServiceBox>
                  </Box>
                )}
              </Box>

              <Box
                onMouseEnter={() => handleMouseEnter("portfolio")}
                onMouseLeave={handleMouseLeave}
                sx={{ position: "relative", cursor: "pointer" }}
              >
                <Link
                  to="#"
                  style={{
                    color: "#000",
                    textDecoration: "none",
                    fontWeight: 700,
                    fontSize: "14px",
                    "&:hover": { color: "#3786fdff" },
                  }}
                >
                  PORTFOLIO
                </Link>

                {openMenu === "portfolio" && (
                  <Box
                    onMouseEnter={() => handleMouseEnter("portfolio")}
                    onMouseLeave={handleMouseLeave}
                    sx={{
                      position: "absolute",
                      top: "100%",
                      left: 0,
                      zIndex: 10,
                    }}
                  >
                    <PortfolioBox
                      setPortfolioFields={setPortfolioFields}
                      portfolioFields={portfolioFields}
                    ></PortfolioBox>
                  </Box>
                )}
              </Box>

              <Box
                onMouseEnter={() => handleMouseEnter("blog")}
                onMouseLeave={handleMouseLeave}
                sx={{ position: "relative", cursor: "pointer" }}
              >
                <Link
                  to="#"
                  style={{
                    color: "#000",
                    textDecoration: "none",
                    fontWeight: 700,
                    fontSize: "14px",
                    "&:hover": { color: "#3786fdff" },
                  }}
                >
                  BLOG
                </Link>

                {openMenu === "blog" && (
                  <Box
                    onMouseEnter={() => handleMouseEnter("blog")}
                    onMouseLeave={handleMouseLeave}
                    sx={{
                      position: "absolute",
                      top: "100%",
                      left: 0,
                      zIndex: 10,
                    }}
                  >
                    <BlogBox
                      setBlogFields={setBlogFields}
                      blogFields={blogFields}
                    ></BlogBox>
                  </Box>
                )}
              </Box>

              <Link
                to="/contact"
                style={{
                  color: "#000",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: 700,
                  "&:hover": { color: "#3786fdff" },
                }}
              >
                CONTACT US
              </Link>
            </Box>

            {/* Right*/}

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Stack
                direction="row"
                divider={<Divider orientation="vertical" flexItem />}
                spacing={2}
                sx={{ alignItems: "center" }}
              >
                {/* search icon */}
                <Box
                  sx={{
                    height: "40px",
                    width: "40px",
                    borderRadius: "50%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#eaf1ff",
                  }}
                >
                  <IoSearch style={{ color: "#0645c4ff", fontSize: "18px" }} />
                </Box>

                {/* cart icon */}
                <Box
                  sx={{
                    height: "40px",
                    width: "40px",
                    borderRadius: "50%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#eaf1ff",
                  }}
                >
                  <FiShoppingCart
                    style={{
                      color: "#0645c4ff",
                      fontSize: "18px",
                    }}
                  />
                </Box>

                {/* Login button */}
                <Button
                  variant="contained"
                  onClick={() => setOpenLogin(true)}
                  sx={{
                    display: { xs: "none", sm: "flex" },
                    backgroundColor: "#011938",
                    color: "#fff",
                    borderRadius: "20px",
                    textTransform: "none",
                    "&:hover": { backgroundColor: "#0d6efd" },
                  }}
                >
                  Login
                </Button>
              </Stack>

              {/* Hamburger */}
              <IconButton
                color="inherit"
                edge="end"
                sx={{ color: "#000", display: { xs: "block", md: "none" } }}
                onClick={() => toggleDrawer(true)}
                aria-label="open menu"
              >
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Drawer  */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => toggleDrawer(false)}
        PaperProps={{
          sx: {
            width: 270,
            backgroundColor: "#fff",
            p: 2,
          },
        }}
      >
        <List sx={{ p: 0 }}>
          {/* HOME */}
          <ListItem disablePadding>
            <ListItemButton onClick={() => toggleDrawer(false)}>
              <Link
                to="/"
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#0645c4",
                  textDecoration: "none",
                }}
              >
                HOME
              </Link>
            </ListItemButton>
          </ListItem>

          {/* PAGES */}
          <ListItem disablePadding>
            <ListItemButton
              sx={{ display: "flex", justifyContent: "space-between" }}
              onClick={() => setOpenMenu(openMenu === "pages" ? null : "pages")}
            >
              <Link
                to="#"
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  textDecoration: "none",
                  color: "#000",
                }}
              >
                PAGES
              </Link>
              <span>
                {openMenu === "pages" ? <FaAngleUp /> : <FaAngleDown />}
              </span>
            </ListItemButton>
          </ListItem>

          {openMenu === "pages" && (
            <Box
              sx={{
                pl: 4,
                pb: 1,
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <Link
                to="/aboutus"
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
              >
                About Us
              </Link>
              <Link
                to="/ourhistory"
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
              >
                Our History
              </Link>
              <Link
                to="/ourteam"
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
              >
                Our Team
              </Link>
              <Link
                to="/faq"
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
              >
                Faq
              </Link>
              <Link
                to="/shop"
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
              >
                Shop
              </Link>
              <Link
                to="/element"
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
              >
                Element
              </Link>
            </Box>
          )}

          {/* SERVICES */}
          <ListItem disablePadding>
            <ListItemButton
              sx={{ display: "flex", justifyContent: "space-between" }}
              onClick={() =>
                setOpenMenu(openMenu === "services" ? null : "services")
              }
            >
              <Link
                to="/service"
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  textDecoration: "none",
                  color: "#000",
                }}
              >
                SERVICES
              </Link>
              <span>
                {openMenu === "services" ? <FaAngleUp /> : <FaAngleDown />}
              </span>
            </ListItemButton>
          </ListItem>

          {openMenu === "services" && (
            <Box
              sx={{
                pl: 4,
                pb: 1,
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <Link
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
                to="/elementalanalysis"
              >
                Elemental Analysis
              </Link>

              <Link
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
                to="/chemicalresearch"
              >
                Chemical Research
              </Link>

              <Link
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
                to="/pathologytesting"
              >
                Pathology Testing
              </Link>

              <Link
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
                to="/artificialintelligence"
              >
                Artificial Itelligence
              </Link>

              <Link
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
                to="/healthcarelabs"
              >
                Health Carelabs
              </Link>

              <Link
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
                to="/diabetestesting"
              >
                Diabetes Testing
              </Link>

              <Link
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
                to="/advancedrobotics"
              >
                Advanced Robotics
              </Link>

              <Link
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
                to="/patholohytestings"
              >
                Pathology Testing
              </Link>

              <Link
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
                to="/alternativeenergy"
              >
                Alternative Energy
              </Link>
            </Box>
          )}

          {/* PORTFOLIO */}
          <ListItem disablePadding>
            <ListItemButton
              sx={{ display: "flex", justifyContent: "space-between" }}
              onClick={() =>
                setOpenMenu(openMenu === "portfolio" ? null : "portfolio")
              }
            >
              <Link
                to="#"
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  textDecoration: "none",
                  color: "#000",
                }}
              >
                PORTFOLIO
              </Link>
              <span>
                {openMenu === "portfolio" ? <FaAngleUp /> : <FaAngleDown />}
              </span>
            </ListItemButton>
          </ListItem>

          {openMenu === "portfolio" && (
            <Box sx={{ pl: 4, pb: 1 }}>
              <Link
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
                to="/masonryview"
              >
                Masonry View
              </Link>
            </Box>
          )}

          {/* BLOG */}
          <ListItem disablePadding>
            <ListItemButton
              sx={{ display: "flex", justifyContent: "space-between" }}
              onClick={() => setOpenMenu(openMenu === "blog" ? null : "blog")}
            >
              <Link
                to="#"
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  textDecoration: "none",
                  color: "#000",
                }}
              >
                BLOG
              </Link>
              <span>
                {openMenu === "blog" ? <FaAngleUp /> : <FaAngleDown />}
              </span>
            </ListItemButton>
          </ListItem>

          {openMenu === "blog" && (
            <Box sx={{ pl: 4, pb: 1 }}>
              <Link
                style={{ py: 0.5, textDecoration: "none", color: "#494949ff" }}
                to="/blogmasonryview"
              >
                Blog Masonry View
              </Link>
            </Box>
          )}

          {/* CONTACT */}
          <ListItem disablePadding>
            <ListItemButton onClick={() => toggleDrawer(false)}>
              <Link
                to="/contact"
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  textDecoration: "none",
                  color: "#000",
                }}
              >
                CONTACT US
              </Link>
            </ListItemButton>
          </ListItem>

          {/* Login button */}
          <ListItem disablePadding sx={{ mt: 2 }}>
            <Button
              fullWidth
              variant="contained"
              sx={{
                background: "#0645c4",
                color: "#fff",
                borderRadius: "8px",
                py: 1,
                fontWeight: 700,
              }}
              onClick={() => {
                setOpenLogin(true);
                toggleDrawer(false);
              }}
            >
              Login
            </Button>
          </ListItem>
        </List>
      </Drawer>

      {/* Login Dialog */}
      <LoginDialog
        open={openLogin}
        onClose={() => setOpenLogin(false)}
        onLoginSuccess={(userData) => setUser(userData)}
      />
    </>
  );
};

export default Header;
