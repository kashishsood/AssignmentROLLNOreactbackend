import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import fs from "fs-extra";

const app = express();
const PORT = 5000;
const USERS_FILE = "./users.json";

app.use(cors());
app.use(bodyParser.json());

// Helper: Read users
const getUsers = async () => {
  const data = await fs.readFile(USERS_FILE, "utf8");
  return JSON.parse(data || "[]");
};

// Signup route
app.post("/signup", async (req, res) => {
  const { name, password } = req.body;
  if (!name || !password)
    return res.status(400).json({ message: "All fields required" });

  const users = await getUsers();
  if (users.find((u) => u.name === name)) {
    return res.status(400).json({ message: "User already exists" });
  }

  users.push({ name, password });
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
  res.json({ message: "Signup successful!" });
});

// Login route
app.post("/login", async (req, res) => {
  const { name, password } = req.body;
  const users = await getUsers();

  const user = users.find((u) => u.name === name && u.password === password);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  res.json({ message: "Login successful!" });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
