const { randomUUID } = require("node:crypto");
const path = require("node:path");
const fs = require("node:fs");
const express = require("express");
const port = 3000;
const app = express();
let users = [];
function readFile() {
  const filePath = path.resolve("./users.json");
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, { encoding: "utf-8" });
    users = content ? JSON.parse(content) : [];
  }
}
function updateFile() {
  const filePath = path.resolve("./users.json");
  const content = JSON.stringify(users);
  fs.writeFileSync(filePath, content, { encoding: "utf-8", flag: "w" });
}

readFile();
function checkEmailExist({ email, id }) {
  readFile();

  const user = users.find((element) => {
    if (id) {
      return element.email == email && element.id != id;
    }
    return element.email == email;
  });
  return user;
}
function findUser(id) {
  readFile();

  const user = users.findIndex((user) => user.id == id);
  return user;
}
app.use(express.json());

app.post("/user", (req, res, next) => {
  const { name, email, age } = req.body;
  const user = checkEmailExist({ email });
  if (user) {
    return res.status(409).json({ message: "Email Already Exists" });
  }
  users.push({
    id: randomUUID(),
    email,
    name,
    age,
  });
  updateFile();

  return res.status(200).json({ message: "User Added Successfully" });
});

app.patch("/user/:userId", (req, res, next) => {
  const { userId } = req.params;
  const { name, email, age } = req.body;
  const index = findUser(userId);
  if (index == -1) {
    return res.status(404).json({ message: "User Not Found" });
  }
  if (email && checkEmailExist({ email, userId })) {
    return res.status(409).json({ message: "Email Already Exists" });
  }
  if (name) {
    users[index].name = name;
  }
  if (age) {
    users[index].age = age;
  }
  if (email) {
    users[index].email = email;
  }
  updateFile();

  return res.status(200).json({ message: "User Updated Successfully" });
});
app.delete("/user/:userId", (req, res, next) => {
  const { userId } = req.params;
  const index = findUser(userId);
  if (index == -1) {
    return res.status(404).json({ message: "User Not Found" });
  }
  const newUsers = users.filter((element) => {
    return element.id != userId;
  });
  users = newUsers;
  updateFile();
  return res.status(200).json({ message: "User Deleted Successfully" });
});

app.get("/user/getByName", (req, res, next) => {
  const { name } = req.query;
  const result = users.filter((elem) => {
    return elem.name.includes(name);
  });
  return res.status(200).json({ message: "done", result });
});
app.get("/user/filter", (req, res, next) => {
  const { minAge } = req.query;
  const result = users.filter((elem) => {
    return elem.age > minAge;
  });
  return res.status(200).json({ message: "done", result });
});

app.get("/user", (req, res, next) => {
  return res.status(200).json({ message: "done", users });
});
app.get("/user/:userId", (req, res, next) => {
  const { userId } = req.params;
  const index = findUser(userId);
  const user = users.find((elem) => {
    return elem.id == userId;
  });
  return user
    ? res.status(200).json({ message: "done", user })
    : res.status(404).json({ message: "User Not Found" });
});

app.all("{/*dummy}", (req, res) => {
  return res.status(404).json({ message: "Invalid Application" });
});

app.listen(port, "127.0.0.1", () => {
  console.log(`application Is running On port ${port}`);
});
