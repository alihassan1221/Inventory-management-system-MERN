const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimiter = require("./middlewares/rateLimiter"); 
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const variantRoutes = require("./routes/variantRoutes");
const orderRoutes = require("./routes/orderRoutes")
const { notFound, errorHandler } = require("./middlewares/errorHandler");

const app = express();

app.use(express.json({ limit: "10kb" }));

app.use(helmet());

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.use(rateLimiter);

const frontendUrl = process.env.FRONTEND_URL;
const allowedOrigins = [
  frontendUrl,
];
app.use(cors({
  origin: function(origin, callback) {
    if (!origin) return callback(null, true); // Postman, curl
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
}));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/variants", variantRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);


app.get("/", (req, res) => res.send("API is running"));

app.use(notFound);
app.use(errorHandler);

module.exports = app;
