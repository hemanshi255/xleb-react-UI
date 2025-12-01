// ==pagesBox.jsx==

import React, { useEffect } from "react";
import axios from "axios";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import { Link } from "react-router-dom";

const PagesBox = ({ pageFields, setPageFields }) => {
  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/pages", {
        headers: { Authorization: "Rs33eHODvLCOWzaL" },
      })
      .then((res) => setPageFields(res.data.Data))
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
          minWidth: "200px",
          borderTop: "3px solid #3772ff",
          backgroundColor: "#fff",
          transition: "opacity 0.3s ease, transform 0.3s ease",
          transform: "translateY(10px)",
          "&:hover": { transform: "translateY(0)" },
        }}
      >
        {pageFields.map((page) => {
          return (
            <ListItem
              sx={{
                padding: "10px 25px",
                fontWeight: 400,
              }}
            >
              <Link
                to={"/" + page.name.replace(/\s+/g, "").toLowerCase()}
                style={{
                  color: "#000",
                  textDecoration: "none",
                  textTransform: "capitalize",
                  "&:hover": {
                    transform: "translateX(12px)",
                  },
                }}
              >
                {page.name}
              </Link>
            </ListItem>
          );
        })}
      </List>
    </>
  );
};

export default PagesBox;
