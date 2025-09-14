// npm i @aws-sdk/client-ses
import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";

const ses = new SESClient({ region: process.env.AWS_REGION });

export const sqsProcessor = async (event) => {
  for (const record of event.Records) {
    const body = JSON.parse(record.body);
    const { message, email } = body.payload;

    const params = {
      Destination: {
        ToAddresses: [email],
      },
      Message: {
        Body: {
          Html: {
            Charset: "UTF-8",
            Data: message,
          },
          Text: {
            Charset: "UTF-8",
            Data: "Su cliente de correo no soporta HTML.",
          },
        },
        Subject: {
          Charset: "UTF-8",
          Data: "Notificacion - Crediya",
        },
      },
      Source: process.env.SES_FROM_EMAIL
    };

    await ses.send(new SendEmailCommand(params));
    console.log(`Se envió correo HTML a ${email}`);
  }

  return { statusCode: 200, body: "OK" };
};
