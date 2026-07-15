const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const tableRoutes = require(
  "./routes/tableRoutes"
);

const notificationRoutes =
  require(
    "./routes/notificationRoutes"
  );

const dashboardRoutes =
  require(
    "./routes/dashboardRoutes"
  );
  const reviewRoutes =
  require(
    "./routes/reviewRoutes"
  );

const errorMiddleware = require("./middleware/errorMiddleware");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/authRoutes");
const restaurantRoutes = require(
  "./routes/restaurantRoutes"
);
const menuRoutes = require(
  "./routes/menuRoutes"
);
const reservationRoutes =
  require(
    "./routes/reservationRoutes"
  );
const favoriteRoutes =
  require(
    "./routes/favoriteRoutes"
  );

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(helmet());
app.use(morgan("dev"));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  "/api/menus",
  menuRoutes
);

app.use(
  "/api/reservations",
  reservationRoutes
);

app.use(
  "/api/dashboard",
  dashboardRoutes
);
app.use(
  "/api/notifications",
  notificationRoutes
);

app.use(
  "/api/reviews",
  reviewRoutes
);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
  });
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);

app.use(
  "/api/restaurants",
  restaurantRoutes
);

app.use(
  "/api/tables",
  tableRoutes
);

app.use(
  "/api/favorites",
  favoriteRoutes
);

app.use(errorMiddleware);

module.exports = app;