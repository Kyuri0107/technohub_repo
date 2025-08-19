import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

const OrderSuccess = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const orderId = state?.orderId || Math.floor(100000 + Math.random() * 900000);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "80vh",
        backgroundColor: "#f0f0f5",
        padding: 3,
      }}
    >
      <Box
        sx={{
          maxWidth: 400,
          width: "100%",
          textAlign: "center",
          backgroundColor: "#fff",
          p: 4,
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <Typography variant="h4" sx={{ color: "#4caf50", mb: 2 }}>
          Order Placed Successfully!
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Thank you for your purchase. Your order ID is:
        </Typography>
        <Typography
          variant="h5"
          sx={{
            fontWeight: "bold",
            letterSpacing: 1.2,
            mb: 4,
          }}
        >
          #{orderId}
        </Typography>
        <Button variant="contained" onClick={() => navigate("/shop")} fullWidth>
          Continue Shopping
        </Button>
      </Box>
    </Box>
  );
};

export default OrderSuccess;
