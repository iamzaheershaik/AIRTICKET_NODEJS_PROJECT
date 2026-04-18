const express = require("express");
const {ServerConfig} = require("./config"); //destructer the logger if you want 
const app = express();
const apiRoutes = require("./routes");

//routes 
app.use("/api", apiRoutes);
app.listen(ServerConfig.PORT, () => {
    console.log(`Server is running on port ${ServerConfig.PORT}`);
    // Logger.info("Successfully started the server", "root", {});
}); 