import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let payments = {
  successRate: 98.5,
  downtime: "0.2%",
  gateways: [
    { name: "Razorpay", uptime: "99.9%", success: "97.5%" },
    { name: "Stripe", uptime: "99.8%", success: "99.1%" }
  ]
};

app.get("/api/payments", (req, res) => {
  res.json(payments);
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
