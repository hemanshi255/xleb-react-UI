// ===portfoliobox.jsx==

import React, { useEffect } from "react";
import axios from "axios";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import { Link } from "react-router-dom";

const PortfolioBox = ({ portfolioFields, setPortfolioFields }) => {
  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/porfolio", {
        headers: { Authorization: "Rs33eHODvLCOWzaL" },
      })
      .then((res) => setPortfolioFields(res.data.Data))
      .catch((err) => console.log(err));
  }, []);
  return (
    <>
      <List
        sx={{
          padding: "0px",
          position: "absolute",
          top: "100%",
          left: 0,
          borderRadius: "10px",
          minWidth: "250px",
          borderTop: "3px solid #3772ff",
          backgroundColor: "#fff",
          transition: "opacity 0.3s ease, transform 0.3s ease",
          transform: "translateY(10px)",
        }}
      >
        {portfolioFields.map((portfolio, index) => {
          return (
            <ListItem
              key={index}
              sx={{
                padding: "10px 25px",
                display: "flex",
                justifyContent: "space-between",
                fontWeight: 400,
              }}
            >
              <Link
                to={"/" + portfolio.name.replace(/\s+/g, "").toLowerCase()}
                underline="none"
                style={{
                  color: "#000",
                  textDecoration: "none",
                  textTransform: "capitalize",
                  "&:hover": {
                    transform: "translateX(12px)",
                  },
                }}
              >
                {portfolio.name}
              </Link>
            </ListItem>
          );
        })}
      </List>
    </>
  );
};

export default PortfolioBox;
