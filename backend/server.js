const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5000",
    methods: ["GET", "POST"]
  },
});

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  socket.on("messages", (data) => {
    console.log(data);

    io.emit("receiveMessage", data);
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected");
  });
});

socket.on("messageDelivered",()=>{
    setStatus("delivered");
});


socket.on("messageSeen",()=>{
    setStatus("seen");
});
app.use(express.json());

app.get("/", (req,res)=>{
    res.send("Server is running successfully");
});

server.listen(5000, () => {
  console.log("Server Running");
});