const { Worker } = require("bullmq");
const Redis = require("ioredis");

const redisConnection = new Redis(
  "add your url",
  { maxRetriesPerRequest: null },
); //error.

//job:{data:name}
const worker = new Worker(
  "taskQueue",
  async (job) => {
    console.log(`task has been satrted for ${job.data.name}`);
    //wait.. promise..
    await new Promise((resolve)=>setTimeout(resolve,10000)) //actula mail..
    console.log(`task has been done for ${job.data.name}`);
  },
  { connection: redisConnection },
);

worker.on("completed", (job) => {
  console.log(`task has been complated for job id ${job.id}`);
});
