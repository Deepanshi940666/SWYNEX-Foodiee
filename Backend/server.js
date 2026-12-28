
require("dotenv").config();

const app = require("./src/app");
const ConnectDB = require("./src/db/db");

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Welcome to FoodieHub Backend!");
});

const startServer = async () => {
  try {
    await ConnectDB();

    app.listen(PORT, () => {
      console.log(`FoodieHub server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
