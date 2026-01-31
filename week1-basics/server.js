import express from "express";
const app = express();
let tasks=[]
app.get("/health", (req, res) => res.json({ status: "ok", version: "v1" }));
app.get("/tasks", (req, res) => res.json(tasks));
app.post("/tasks", express.json(), (req, res) => {
  tasks.push({ id: Date.now(), ...req.body });
  res.status(201).json(tasks[tasks.length - 1]);
});
app.listen(3000,()=>console.log('TaskFlow v1 running on port 3000'))