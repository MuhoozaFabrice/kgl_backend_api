const dotenv = require("dotenv");
const app = require("./app");
const connectDatabase = require("./config/db");

dotenv.config();

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDatabase();
    const server = app.listen(PORT, () => {
      console.log(`KGL Backend API running on port ${PORT}`);
    });

    server.on("error", (error) => {
      if (error.code === "EADDRINUSE") {
        console.error(`Error: Port ${PORT} is already in use. Please free the port or change PORT environment variable.`);
        process.exit(1);
      } else {
        throw error;
      }
    });
  } catch (error) {
    console.error(`Server failed to start: ${error.message}`);
    process.exit(1);
  }
};

startServer();
