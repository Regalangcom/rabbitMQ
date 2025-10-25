import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import controllers from "./controllers/send-message.js";
import RabbitMqConfig from "./config/rabbitmq.js";
dotenv.config();

const PORT = 4000;

const RABBITMQ_HOST = process.env.RABBITMQ_HOST;
const RABBITMQ_PORT = process.env.RABBITMQ_PORT;
const RABBITMQ_USERNAME = process.env.RABBITMQ_USERNAME;
const RABBITMQ_PASSWORD = process.env.RABBITMQ_PASSWORD;
const RABBITMQ_VHOST = process.env.RABBITMQ_VHOST;

console.log({
  RABBITMQ_HOST,
  RABBITMQ_PASSWORD,
  RABBITMQ_PORT,
  RABBITMQ_USERNAME,
  RABBITMQ_VHOST,
});

const app = express();

// BODY PARSER
app.use(bodyParser.json());

app.post("/api/send", controllers.SendMessageToRedis);

const queueName = "whatsapp";
const rabbitMqConfig = new RabbitMqConfig();

await rabbitMqConfig.connect();
await rabbitMqConfig.subscribeToQueue(queueName, (message) => {
  console.log("received message", message);
});

app.listen(PORT, () => {
  console.log(`server is listen in port ${PORT}`);
});
