// ===blogbox.jsx===

import React, { useEffect } from "react";
import axios from "axios";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import { Link } from "react-router-dom";

const BlogBox = ({ blogFields, setBlogFields }) => {
  useEffect(() => {
    axios
      .get(" https://generateapi.techsnack.online/api/blog", {
        headers: { Authorization: "Rs33eHODvLCOWzaL" },
      })
      .then((res) => setBlogFields(res.data.Data))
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
        {blogFields.map((service, index) => {
          return (
            <ListItem
              key={index}
              sx={{
                padding: "10px 25px",
                fontWeight: 400,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Link
                to={"/" + service.name.replace(/\s+/g, "").toLowerCase()}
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
                {service.name}
              </Link>
            </ListItem>
          );
        })}
      </List>
    </>
  );
};

export default BlogBox;
