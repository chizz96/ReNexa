import { BrevoClient } from ("@getbrevo/brevo")

const client = new BrevoClient({
    apiKey:process.env.BREVO_API_KEY
})

export const sendEmail = async(content)=>{
    try{
        const response = await client.transactionalEmails.sendTransacEmail({
            sender:{
                name: "ReNexa",
                email: process.env.BREVO_EMAIL
            },
            to:[{
                name:content.name,
                email:content.email
            }],
            subject:content.subject,
            htmlContent:content.htmlContent
        })

        console.log("Email sent successfully", response.messageId)

    }catch(error){
        console.log('failure to send email: ', error)
    }
}

