import  SibApiV3Sdk from 'sib-api-v3-sdk';
import { myConfig } from '../config/myConfig.js';
const { SibApiV3SdkException } = 'sib-api-v3-sdk';


const defaultClient = SibApiV3Sdk.ApiClient.instance;
var apiKey = defaultClient.authentications['api-key'];
apiKey.apiKey = myConfig.brevo.brevo_api_key ;


const SendEmail = async (receiverEmail, htmlContent) => {
 
    const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();
    const sender = {
        email: "ravikishansingh7277@gmail.com",
        name: "RVBrothers Pvt. Ltd."
    };
    const receivers = [
        {
            email: receiverEmail,
        },
    ];

    try {
        const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
        sendSmtpEmail.sender = sender;
        sendSmtpEmail.to = receivers;
        sendSmtpEmail.subject = "Password Reset Email";
        sendSmtpEmail.htmlContent = htmlContent;

        const sendEmailResponse = await apiInstance.sendTransacEmail(sendSmtpEmail);
        return sendEmailResponse;
    } catch (error) {
        if (error instanceof SibApiV3SdkException) {
            console.log(`Error sending email: ${error}`);
            return error;
        }
        console.error(`Unexpected error occurred: ${error}`);
        throw error;
    }

}

export  {SendEmail}
