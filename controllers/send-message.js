import RabbitMqConfig from "../config/rabbitmq.js";

const SendMessageToRedis = async (req, res) => {
  try {
    const { message } = req.body;
    const exchangeName = "notification";
    const routingKey = "whatsapp";
    const rabbitmqConfig = new RabbitMqConfig();

    // open connection
    await rabbitmqConfig.connect();

    // create exchange
    // await rabbitmqConfig.createExchange("notification", "whatsapp")

    // send message to publish
    // await rabbitmqConfig.createQueue("whatsapp");
    // bind q

    // await rabbitmqConfig.bindQueue()

    // note if your have exchange , routing key , bind existing your call publishToQueue
    await rabbitmqConfig.publishToQueue(exchangeName, routingKey, message);

    //close connection
    await rabbitmqConfig.close();

    return res.status(200).json({ message: "OK" });
  } catch (error) {
    console.log(error);
  }
};

const controllers = { SendMessageToRedis };

export default controllers;
