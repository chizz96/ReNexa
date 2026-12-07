export const resetPasswordTemplete = (firstName)=>{
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f4f4f4;
            margin: 0;
            padding: 0;
        }

        .container {
            max-width: 600px;
            margin: 20px auto;
            background-color: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        }

        .header {
            background: linear-gradient(135deg,  #2E7D32 0%, #FBC02D 100%);
            color: #ffffff;
            padding: 30px;
            text-align: center;
        }

        .header h1 {
            margin: 0;
            font-size: 28px;
        }

        .content {
            padding: 30px;
        }

        .success-message {
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 20px 0;
        }

        .checkmark {
            width: 60px;
            height: 60px;
            background-color: #26c281;
            border-radius: 50%;
            color: #ffffff;
            font-size: 40px;
            text-align: center;
            line-height: 60px;
            margin-right: 15px;
        }

        .success-text {
            font-size: 22px;
            color: #26c281;
            font-weight: bold;
        }

        .message {
            color: #333;
            font-size: 16px;
            line-height: 1.7;
            margin: 20px 0;
        }

        .security-box {
            background-color: #f0f8f5;
            border-left: 4px solid #26c281;
            padding: 20px;
            border-radius: 6px;
            margin: 20px 0;
        }

        .security-box h3 {
            margin-top: 0;
            color: #26c281;
        }

        .security-box ul {
            padding-left: 20px;
            color: #333;
        }

        .security-box li {
            margin: 8px 0;
        }

        .footer {
            background-color: #f4f4f4;
            padding: 20px;
            text-align: center;
            font-size: 12px;
            color: #999;
        }
    </style>
</head>
<body>

<div class="container">

    <div class="header">
        <h1>Password Reset Successful</h1>
    </div>

    <div class="content">

        <div class="success-message">
            <div class="checkmark">✓</div>
            <div class="success-text">Password Updated!</div>
        </div>

        <div class="message">
            Hi <strong>${firstName}</strong>,
        </div>

        <div class="message">
            Your ReNexa account password has been successfully reset.
            You can now sign in using your new password.
        </div>

        <div class="security-box">
            <h3>Security Reminder</h3>
            <ul>
                <li>Your old password is no longer valid.</li>
                <li>Use your new password the next time you log in.</li>
                <li>If you did not reset your password, please contact our support team immediately.</li>
            </ul>
        </div>

        <div class="message">
            Thank you for helping us keep your account secure.
        </div>

        <div class="message">
            Regards,<br>
            <strong>ReNexa Team</strong>
        </div>

    </div>

    <div class="footer">
        <p>&copy; 2026 ReNexa. All rights reserved.</p>
        <p>This is an automated email. Please do not reply to this message.</p>
    </div>

</div>

</body>
</html>`
}

