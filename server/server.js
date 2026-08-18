const express = require("express");
const mongoose = require("mongoose");
const dns = require("dns");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

const notesRouter = require("./routes/notesRouter.js");

dotenv.config({ path: path.resolve(__dirname, ".env") });

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/notes", notesRouter);

const PORT = process.env.PORT || 5005;

mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("Database Connected");

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.log("Database Connection Error:", error);
  });
