const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId, ServerApiVersion } = require("mongodb");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());

// Mongo client
const client = new MongoClient(process.env.MONGO_URL, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

const isValidId = (id) => ObjectId.isValid(id);

async function run() {
  try {
    await client.connect();
    console.log("✅ MongoDB connected");

    const db = client.db("interactive_dashboard");

    const userCollection = db.collection("user");
    const productCollection = db.collection("products");
    const buyProductCollection = db.collection("buyProducts");
    const cartCollection = db.collection("carts");
    const contactCollection = db.collection("contacts");

    // ================= USER =================
    app.put("/create-user/:email", async (req, res) => {
      const { email } = req.params;
      const result = await userCollection.updateOne(
        { email },
        { $set: req.body },
        { upsert: true },
      );
      res.send(result);
    });

    app.get("/user", async (req, res) => {
      res.send(await userCollection.find({}).toArray());
    });

    app.get("/user/:email", async (req, res) => {
      res.send(
        await userCollection.find({ email: req.params.email }).toArray(),
      );
    });

    // ================= PRODUCT =================
    app.post("/allProduct", async (req, res) => {
      res.send(await productCollection.insertOne(req.body));
    });

    app.get("/allProduct", async (req, res) => {
      res.send(await productCollection.find({}).toArray());
    });

    app.get("/products/:category", async (req, res) => {
      res.send(
        await productCollection
          .find({ category: req.params.category })
          .toArray(),
      );
    });

    app.get("/product/:id", async (req, res) => {
      if (!isValidId(req.params.id))
        return res.status(400).send({ message: "Invalid ID" });

      res.send(
        await productCollection.findOne({ _id: new ObjectId(req.params.id) }),
      );
    });

    app.put("/productId/:id", async (req, res) => {
      if (!isValidId(req.params.id))
        return res.status(400).send({ message: "Invalid ID" });

      res.send(
        await productCollection.updateOne(
          { _id: new ObjectId(req.params.id) },
          { $set: { quantity: req.body.quantity } },
        ),
      );
    });

    app.delete("/product/:id", async (req, res) => {
      if (!isValidId(req.params.id))
        return res.status(400).send({ message: "Invalid ID" });

      res.send(
        await productCollection.deleteOne({ _id: new ObjectId(req.params.id) }),
      );
    });

    // ================= CART =================
    app.post("/cartProducts", async (req, res) => {
      res.send(await cartCollection.insertOne(req.body));
    });

    app.get("/cartProducts", async (req, res) => {
      res.send(await cartCollection.find({}).toArray());
    });

    app.get("/cartProducts/:email", async (req, res) => {
      res.send(
        await cartCollection.find({ email: req.params.email }).toArray(),
      );
    });

    app.delete("/cartProduct/:id", async (req, res) => {
      if (!isValidId(req.params.id))
        return res.status(400).send({ message: "Invalid ID" });

      res.send(
        await cartCollection.deleteOne({ _id: new ObjectId(req.params.id) }),
      );
    });

    // ================= BUY =================
    app.post("/buyProducts", async (req, res) => {
      res.send(await buyProductCollection.insertOne(req.body));
    });

    app.get("/buyProducts", async (req, res) => {
      res.send(await buyProductCollection.find({}).toArray());
    });

    app.get("/buyProduct/:email", async (req, res) => {
      res.send(
        await buyProductCollection.find({ email: req.params.email }).toArray(),
      );
    });

    app.get("/buyProductId/:id", async (req, res) => {
      if (!isValidId(req.params.id))
        return res.status(400).send({ message: "Invalid ID" });

      res.send(
        await buyProductCollection.findOne({
          _id: new ObjectId(req.params.id),
        }),
      );
    });

    app.put("/buyProductPayment/:id", async (req, res) => {
      if (!isValidId(req.params.id))
        return res.status(400).send({ message: "Invalid ID" });

      res.send(
        await buyProductCollection.updateOne(
          { _id: new ObjectId(req.params.id) },
          { $set: { payment: req.body.payment } },
        ),
      );
    });

    app.put("/buyDelivered/:id", async (req, res) => {
      if (!isValidId(req.params.id))
        return res.status(400).send({ message: "Invalid ID" });

      res.send(
        await buyProductCollection.updateOne(
          { _id: new ObjectId(req.params.id) },
          { $set: { delivered: req.body.delivered } },
        ),
      );
    });

    app.delete("/buyProduct/:id", async (req, res) => {
      if (!isValidId(req.params.id))
        return res.status(400).send({ message: "Invalid ID" });

      res.send(
        await buyProductCollection.deleteOne({
          _id: new ObjectId(req.params.id),
        }),
      );
    });

    // ================= CONTACT =================
    app.post("/contact", async (req, res) => {
      res.send(await contactCollection.insertOne(req.body));
    });

    app.get("/contact", async (req, res) => {
      res.send(await contactCollection.find({}).toArray());
    });

    app.delete("/contact/:id", async (req, res) => {
      if (!isValidId(req.params.id))
        return res.status(400).send({ message: "Invalid ID" });

      res.send(
        await contactCollection.deleteOne({ _id: new ObjectId(req.params.id) }),
      );
    });
  } catch (error) {
    console.error("❌ Server startup failed:", error);
    process.exit(1);
  }
}

run();

app.get("/", (req, res) => {
  res.send("Running Interactive Dashboard");
});

app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
