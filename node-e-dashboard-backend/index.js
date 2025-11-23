const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("./db/config");
const User = require("./db/User");
const Product = require("./db/Product");
const Food = require("./db/foodModel");

const app = express();
const jwtKey = "e-com";

app.use(express.json());
app.use(cors());

// Signup Route
app.post("/register", async (req, resp) => {
  try {
    const { name, email, password, mobile, location } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return resp.status(400).json({ error: "User already exists" });
    }

    // Hash the password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user with hashed password
    let user = new User({
      name,
      email,
      password: hashedPassword,
      mobile,
      location,
    });

    const result = await user.save();

    // Generate JWT token
    const token = jwt.sign({ user: result }, jwtKey, { expiresIn: "2h" });

    resp.send({ result, auth: token });
  } catch (error) {
    console.error("Registration error:", error);
    resp.status(500).json({ error: "Internal server error" });
  }
});

// Login Route
app.post("/login", async (req, resp) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return resp.status(404).json({ error: "User not found" });
    }

    // Compare passwords
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return resp.status(401).json({ error: "Invalid credentials" });
    }

    // Generate JWT token
    const token = jwt.sign({ user }, jwtKey, { expiresIn: "2h" });

    resp.send({ user, auth: token });
  } catch (error) {
    console.error("Login error:", error);
    resp.status(500).json({ error: "Internal server error" });
  }
});

app.post("/add-product", VerifyToken, async (req, resp) => {
  let product = new Product(req.body);
  let result = await product.save();
  resp.send(result);
});

app.get("/products", VerifyToken, async (req, resp) => {
  const products = await Product.find();
  if (products.length > 0) {
    resp.send(products);
  } else {
    resp.send({ result: "No Product found" });
  }
});

app.delete("/product/:id", VerifyToken, async (req, resp) => {
  let result = await Product.deleteOne({ _id: req.params.id });
  resp.send(result);
}),
  app.get("/product/:id", VerifyToken, async (req, resp) => {
    let result = await Product.findOne({ _id: req.params.id });
    if (result) {
      resp.send(result);
    } else {
      resp.send({ result: "No Record Found." });
    }
  });

app.put("/product/:id", VerifyToken, async (req, resp) => {
  let result = await Product.updateOne(
    { _id: req.params.id },
    { $set: req.body }
  );
  resp.send(result);
});

app.put("/product/:id", VerifyToken, async (req, resp) => {
  let result = await Product.updateOne(
    { _id: req.params.id },
    { $set: req.body }
  );
  resp.send(result);
});

app.get("/search/:key", VerifyToken, async (req, resp) => {
  let result = await Product.find({
    $or: [
      {
        name: { $regex: req.params.key },
      },
      {
        company: { $regex: req.params.key },
      },
      {
        category: { $regex: req.params.key },
      },
    ],
  });
  resp.send(result);
});

// function VerifyToken(req, resp, next) {
//   let token = req.headers["authorization"];

//   if (token) {
//     token = token.split(" ")[1]; // Extract the token part
//     console.warn("middleware checking if", token);

//     Jwt.verify(token, jwtKey, (err, valid) => {
//       if (err) {
//         return resp
//           .status(401)
//           .send({ result: "Please provide a valid token" });
//       } else {
//         next(); // Proceed to the next middleware or route handler
//       }
//     });
//   } else {
//     return resp
//       .status(403)
//       .send({ result: "Please add a token in the header" });
//   }
// }

function VerifyToken(req, resp, next) {
  let token = req.headers["authorization"];
  if (token) {
    token = token.split(" ")[1]; // Remove 'Bearer ' from the token
    jwt.verify(token, jwtKey, (err, valid) => {
      if (err) {
        resp.status(401).send({ result: "Please provide a valid token" });
      } else {
        next();
      }
    });
  } else {
    resp.status(403).send({ result: "Please add token with the header" });
  }
}

app.get("/foods", async (req, res) => {
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000);
