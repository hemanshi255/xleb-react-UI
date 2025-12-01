// ==serviceBox.jsx===

import React, { useEffect } from "react";
import axios from "axios";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import { Link } from "react-router-dom";

const ServiceBox = ({ serviceFields, setServiceFields }) => {
  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/services", {
        headers: { Authorization: "Rs33eHODvLCOWzaL" },
      })
      .then((res) => setServiceFields(res.data.Data))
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
        {serviceFields.map((service, index) => {
          return (
            <ListItem
              key={index}
              sx={{
                padding: "10px 25px",
                fontWeight: 400,
              }}
            >
              <Link
                to={"/" + service.name.replace(/\s+/g, "").toLowerCase()}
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

export default ServiceBox;
