const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

let currentQuestion = 0;

io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("join_quiz", () => {
    socket.join("quiz_room");
  });
});

app.get("/next", (req, res) => {
  currentQuestion++;

  io.to("quiz_room").emit("next_question", {
    index: currentQuestion
  });

  res.send("OK");
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("Running on " + PORT);
  console.log("deploy trigger");
});
