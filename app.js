const express = require("express");
//refereance variable crearte..
const app = express();
app.use(express.json()); //gloabl middleware..
require("dotenv").config();
const cron = require("node-cron");
const Redis = require("ioredis");
const { Queue } = require("bullmq");

const DbConnection = require("./src/utils/DBConnection");
DbConnection();

//require userRoutes

const userRoutes = require("./src/routes/UserRoutes");
app.use(userRoutes); //--> glob middleware..

// cron.schedule("*/30 * * * * *", () => {
//   console.log("every min cron");
// });

const redisConnection = new Redis(
  "add your url",
);
const myQueue = new Queue("taskQueue",{connection:redisConnection})

app.post("/add-task",async(req,res)=>{

    const name = req.body.name
    await myQueue.add("task",{name},{delay:0})
    res.json({
      messsage:`your task has been assigned`
    })

})

//const PORT = 3000;
const PORT = process.env.PORT || 3000;

//server creation.
app.listen(PORT, () => {
  console.log(`server started on port ${PORT}`);
});
