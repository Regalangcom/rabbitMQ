import amqp from "amqplib";
import dotenv from "dotenv";
dotenv.config();

// define config options
const RABBITMQ_HOST = process.env.RABBITMQ_HOST;
const RABBITMQ_PORT = process.env.RABBITMQ_PORT;
const RABBITMQ_USERNAME = process.env.RABBITMQ_USERNAME;
const RABBITMQ_PASSWORD = process.env.RABBITMQ_PASSWORD;
const RABBITMQ_VHOST = process.env.RABBITMQ_VHOST;

// define url
const RABBITMQ_URL = `amqp://${RABBITMQ_USERNAME}:${RABBITMQ_PASSWORD}@${RABBITMQ_HOST}:${RABBITMQ_PORT}${RABBITMQ_VHOST}`;

class RabbitMqConfig {
  constructor() {
    this.channel = null;
  }

  async connect() {
    try {
      const conn = await amqp.connect(RABBITMQ_URL);
      this.channel = await conn.createChannel();
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

//   async createQueue(queueName, options = {}) {
//     // this you use if your queue have setting qourom inside type web menegamaent
//     const defaultOptions = {
//       durable: true,
//       arguments: { "x-queue-type": "quorum" },
//     };

//     await this.channel.assertQueue(queueName, {
//       ...defaultOptions,
//       ...options,
//     });
//   }

//   async createExchange(exchangeName, type = "direct", options = {}) {
//     const defaultOptions = { durable: true };
//     await this.channel.assertExchange(exchangeName, type, {
//       ...defaultOptions,
//       ...options,
//     });
//     console.log(`[RabbitMQ] Exchange created: ${exchangeName} (${type})`);
//   }

  // Bind queue to exchange
//   async bindQueue(queueName, exchangeName, routingKey = "") {
//     await this.channel.bindQueue(queueName, exchangeName, routingKey);
//     console.log(
//       `[RabbitMQ] Bound queue "${queueName}" -> exchange "${exchangeName}" with key "${routingKey}"`
//     );
//   }

  async publishToQueue(exchangeName, routingKey, message) {
    // using sendToQueue by defaut akan men deliver ke queue langsung
    // this.channel.sendToQueue(queueName, Buffer.from(message));

    // using publis harus melewati exchange
    this.channel.publish(exchangeName, routingKey, Buffer.from(message));
    console.log(`send message tp ${routingKey} in ${RABBITMQ_VHOST}`);
  }

  async subscribeToQueue(queueName, callback, options) {
    await this.channel.consume(
      queueName,
      (msg) => {
        const message = msg.content.toString();
        callback(message);
        this.channel.ack(msg);
      },
      options
    );
  }

  async close() {
    await this.channel.close();
  }
}

export default RabbitMqConfig;
