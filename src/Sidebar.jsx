// ===sidebar.jsx===

import { useState } from "react";
import { Link } from "react-router-dom";
import { Box, List, ListItem, ListItemText } from "@mui/material";

const services = [
  { id: "elemental", title: "Elemental Analysis", path: "/elementalanalysis" },
  { id: "Chemical", title: "Chemical Research", path: "/chemicalresearch" },
  { id: "Pathology", title: "Pathology Testing", path: "/pathologytesting" },
  {
    id: "Artificial",
    title: "Artificial Intelligence",
    path: "/artificialintelligence",
  },
  { id: "Healthcare", title: "Healthcare Labs", path: "/healthcarelabs" },
  { id: "Diabetes", title: "Diabetes Testing", path: "/diabetestesting" },
  { id: "Robotics", title: "Advanced Robotics", path: "/advancedrobotics" },
  { id: "Testing", title: "Pathology Testing", path: "/patholohytestings" },
  {
    id: "Alternative",
    title: "Alternative Energy",
    path: "/alternativeenergy",
  },
];

const Sidebar = ({ active }) => {
  return (
    <>
      <List sx={{ width: "100%" }}>
        {services.map((item, index) => (
          <ListItem
            key={item.id}
            component={Link}
            to={item.path}
            selected={active === item.id}
            sx={{
              mb: 2,
              borderRadius: "50px",
              background: item.id === active ? "#001637" : "transparent",
              padding: item.id === active ? "12px 20px" : "8px 0px",
              transition: "0.3s",
              textDecoration: "none",
              color: "inherit",
              display: "flex",
            }}
          >
            <Box
              sx={{
                width: 8,
                height: 8,
                background: "#3772ff",
                borderRadius: "50%",
                mr: "6px",
                ml: item.id === active ? "6px" : 0,
              }}
            />
            <ListItemText
              primary={item.title}
              primaryTypographyProps={{
                fontSize: "15px",
                fontWeight: item.id === active ? 700 : 500,
                color: item.id === active ? "#fff" : "#071a34",
              }}
            />
          </ListItem>
        ))}
      </List>
    </>
  );
};

export default Sidebar;
