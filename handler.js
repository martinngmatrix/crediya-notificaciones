import { SNSClient, PublishCommand, SubscribeCommand } from "@aws-sdk/client-sns";

const snsClient = new SNSClient({ region: process.env.AWS_REGION });

export const sqsProcessor = async (event) => {
  for (const record of event.Records) {
    const { message, email } = JSON.parse(record.body);

    await snsClient.send(new SubscribeCommand({
      TopicArn: process.env.MY_SNS_TOPIC_ARN,
      Protocol: "email",
      Endpoint: email,
    }));

    await snsClient.send(new PublishCommand({
      TopicArn: process.env.MY_SNS_TOPIC_ARN,
      Message: `Su solicitud fue: ${message}`,
      Subject: "Notificación desde Lambda",
    }));

    console.log(`Se procesó mensaje para ${email}`);
  }
  return { statusCode: 200, body: "OK" };
};
