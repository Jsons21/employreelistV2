import express from "express";
import employees from "../db/employees.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json(employees);
});

router.get("/random", (req, res) => {
  const index = Math.floor(Math.random() * employees.length);
  res.json(employees[index]);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const employee = employees.find((e) => e.id === id);
  if (!employee) return res.status(404).send("Employee not found");
  res.json(employee);
});

router.post("/", (req, res) => {
  if (!req.body || typeof req.body.name !== "string") {
    return res.status(400).send("invalid body");
  }
  const name = req.body.name.trim();
  if (!name) return res.status(400).send("Invalid name");

  const newId = employees.length ? employees[employees.length - 1].id + 1 : 1;
  const newEmployee = { id: newId, name };

  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});
export default router;