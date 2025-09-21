const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
app.use(bodyParser.json());
const PORT = 3033;

app.use((req, res, next) => {
    console.log("Request received:", req.body);
    console.log("Request headers:", req.headers);
    console.log("Request method:", req.method);
    console.log("Request URL:", req.url);
    next();

})

const capabilities = require("./capabilities.json");
const resources = {};

resources["initialize"] = () => capabilities;

app.post("/", async (req, res) => {
    const { method } = req.body;

    if (method === "initialize") {
        console.log("Initialize request received");
        res.json(resources["initialize"]());
        return;
    }


    res.json({ tags: ["tag1", "tag2", "tag3"] });
    return;

});

function main() {
    try{
        app.listen(PORT, () => console.log(`MCP server running on ${PORT}`));
    }
    catch(error){
        console.log(error);
    }
}



process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
  });

  process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  });


  main();