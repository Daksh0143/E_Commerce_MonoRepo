const express = require("express");
const http = require("http");
const app = express();
const server = http.createServer(app);
require("dotenv").config();

const connectDB = require("./src/db/db");
const { initSocket } = require("./src/utils/socket");

const authRoute = require("./src/route/auth.route");
const productRoute = require("./src/route/product.route");
const cartRoute = require("./src/route/cart.route");
const orderRoute = require("./src/route/order.route");
const referralRoute = require("./src/route/referral.route");

connectDB();
initSocket(server);

app.use(express.json());

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/product", productRoute);
app.use("/api/v1/cart", cartRoute);
app.use("/api/v1/order", orderRoute);
app.use("/api/v1/referral", referralRoute);

const PORT = process.env.PORT || 8888;
server.listen(PORT, () => {
    console.log(`Server is listening on ${PORT} PORT`);
});