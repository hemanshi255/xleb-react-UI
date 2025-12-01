// ===logindialog.jsx===

import React, { useState } from "react";
import axios from "axios";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { Formik, Form, Field } from "formik";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import { DialogActions } from "@mui/material";
import { MdEmail } from "react-icons/md";

const LoginDialog = ({ open, onClose, onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [userData, setUserData] = useState(null);

  const handleLogin = async (values) => {
    try {
      await axios.post(
        "https://generateapi.techsnack.online/auth/login",
        {
          email: values.email,
          password: values.password,
        },
        {
          headers: {
            Authorization: "Rs33eHODvLCOWzaL",
          },
        }
      );

      const userRes = await axios.get(
        "https://generateapi.techsnack.online/auth/authUser",
        { headers: { Authorization: "Rs33eHODvLCOWzaL" } }
      );

      alert("Login Successfully");
      setUserData(userRes.data);
      console.log(userRes.data);

      onClose();
      if (onLoginSuccess) {
        onLoginSuccess(userRes.data);
      }
    } catch (err) {
      console.log(err);
      alert("Login failed");
    }
  };

  const handleSignup = async (values, { resetForm }) => {
    try {
      await axios.post(
        "https://generateapi.techsnack.online/auth/signUp",
        {
          name: values.name,
          email: values.email,
          password: values.password,
        },
        {
          headers: {
            Authorization: "Rs33eHODvLCOWzaL",
          },
        }
      );

      alert("SignUp successfully");
      setIsLogin(true);
      resetForm();
    } catch (err) {
      console.log(err);
      alert("SignUp failed");
    }
  };
  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
        <IconButton
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8, color: "#fff" }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent>
          <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
            <Box
              variant="img"
              component="img"
              sx={{
                width: "30%",
              }}
              src="logo.svg"
            ></Box>
          </Box>

          {isLogin ? (
            <Formik
              enableReinitialize
              initialValues={{ email: "", password: "" }}
              onSubmit={handleLogin}
            >
              {({ values, handleChange }) => (
                <Form>
                  <Typography sx={{ marginBottom: "5px", fontWeight: 600 }}>
                    Email
                  </Typography>

                  <Field
                    name="email"
                    value={values.email || ""}
                    required
                    placeholder="Enter Your Email"
                    style={{
                      width: "100%",
                      padding: "10px 0px",
                      fontSize: "15px",
                      border: "1px solid #999999ff",
                      borderRadius: "5px",
                      marginBottom: "15px",
                    }}
                  />

                  <Typography sx={{ marginBottom: "5px", fontWeight: 600 }}>
                    Password
                  </Typography>
                  <Field
                    name="password"
                    value={values.password || ""}
                    required
                    placeholder="Enter Your Password"
                    style={{
                      width: "100%",
                      padding: "10px 0px",
                      fontSize: "15px",
                      border: "1px solid #999999ff",
                      borderRadius: "5px",
                      marginBottom: "15px",
                    }}
                  />

                  <DialogActions>
                    <Button type="submit" variant="contained" fullWidth>
                      Login
                    </Button>
                  </DialogActions>

                  <Link
                    href="#"
                    onClick={() => setIsLogin(false)}
                    sx={{
                      fontWeight: "bold",
                      fontSize: "18px",
                      display: "block",
                      textAlign: "center",
                      marginTop: "10px",
                    }}
                  >
                    Create Account
                  </Link>
                </Form>
              )}
            </Formik>
          ) : (
            <Formik
              enableReinitialize
              initialValues={{ name: "", email: "", password: "" }}
              onSubmit={handleSignup}
            >
              {({ values }) => (
                <Form>
                  <Typography sx={{ marginBottom: "5px", fontWeight: 600 }}>
                    Name
                  </Typography>
                  <Field
                    name="name"
                    value={values.name || ""}
                    required
                    placeholder="Enter Your Name"
                    style={{
                      width: "100%",
                      padding: "10px 0px",
                      fontSize: "15px",
                      border: "1px solid #999999ff",
                      borderRadius: "5px",
                      marginBottom: "10px",
                    }}
                  />

                  <Typography sx={{ marginBottom: "5px", fontWeight: 600 }}>
                    Email
                  </Typography>
                  <Field
                    name="email"
                    value={values.email || ""}
                    required
                    placeholder="Enter Your Email"
                    style={{
                      width: "100%",
                      padding: "10px 0px",
                      fontSize: "15px",
                      border: "1px solid #999999ff",
                      borderRadius: "5px",
                      marginBottom: "10px",
                    }}
                  />

                  <Typography sx={{ marginBottom: "5px", fontWeight: 600 }}>
                    password
                  </Typography>
                  <Field
                    name="password"
                    value={values.password || ""}
                    required
                    placeholder="Enter Your Password"
                    style={{
                      width: "100%",
                      padding: "10px 0px",
                      fontSize: "15px",
                      border: "1px solid #999999ff",
                      borderRadius: "5px",
                      marginBottom: "10px",
                    }}
                  />

                  <DialogActions>
                    <Button type="submit" variant="contained" fullWidth>
                      Sign Up
                    </Button>
                  </DialogActions>
                </Form>
              )}
            </Formik>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default LoginDialog;
