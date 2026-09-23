const express = require("express");
const app = express();
const { Server } = require("socket.io");
const http = require("http");
const path = require("path");
const { join } = require("path");
const server = http.createServer(app);
const io = new Server(server);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

io.on("connection", (socket) => {
  //   socket.on("message", (data) => {
  // io.emit("new-message",data)
  // socket.broadcast.emit("new-message", data);
  //   });

  socket.on("message", ({ room, msg }) => {
    // socket.broadcast.emit("new-message", data);
    socket.to(room).emit('new-message',msg)
  });

  socket.on("join-room", (room) => {
    socket.join(room);
    // socket.to(room).emit('new-message',msg)
  });

  socket.on("disconnect", () => {
    console.log("Disconnected from the server");
  });
});

server.listen(3500, () => {
  console.log("Listening at port 3500");
});

// app.get("/",(req,res)=>{

// })

// const server=app.listen(3500,()=>{
//     console.log("Listening at port 3500")
// })

// const io=new Server(server)
