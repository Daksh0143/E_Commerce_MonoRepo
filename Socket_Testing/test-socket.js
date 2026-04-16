const { io } = require("socket.io-client");

// Change URL and Port if needed
const socket = io("http://localhost:8888");

console.log("Connecting to WebSocket...");

socket.on("connect", () => {
  console.log("Connected! Socket ID:", socket.id);
  console.log("Listening for events: 'user:login', 'order:placed', 'stock:update'...");
});

socket.on("user:login", (data) => {
  console.log("🔥 Live Event: User Logged In", data);
});

socket.on("order:placed", (data) => {
  console.log("💰 Live Event: New Order Placed!", data);
});

socket.on("stock:update", (data) => {
  console.log("📦 Live Event: Stock Created", data);
});

socket.on("disconnect", () => {
  console.log("Disconnected from server");
});
