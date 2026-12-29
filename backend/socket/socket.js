import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { Server } from "socket.io";
import http from "http";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: process.env.URL || "https://instaclone-5pre.onrender.com",
        methods: ["GET", "POST"],
        credentials: true,
    },
    transports: ["websocket", "polling"],
});

const userSocketMap = {};

export const getRecieverSocketId = (receiverId) => {
    if (!receiverId) return undefined;
    return userSocketMap[receiverId.toString()];
};

io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId;
    if (userId && userId !== "undefined") {
        userSocketMap[userId.toString()] = socket.id;
    }
    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    socket.on("disconnect", () => {
        if (userId && userId !== "undefined") {
            delete userSocketMap[userId.toString()];
        }
        io.emit("getOnlineUsers", Object.keys(userSocketMap));
    });
});

export { app, server, io };
