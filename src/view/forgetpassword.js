export const forgetPasswordTemplete = (firstName, resetUrl) => {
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
            overflow: hidden;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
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

        .icon {
            width: 70px;
            height: 70px;
            border-radius: 50%;
            background-color: #EC2D01;
            color: white;
            text-align: center;
            line-height: 70px;
            font-size: 35px;
            margin: 0 auto 20px;
        }

        .message {
            color: #333;
            font-size: 16px;
            line-height: 1.7;
            margin-bottom: 20px;
        }

        .link-box {
            background-color: #f4f4f4;
            padding: 15px;
            border-radius: 6px;
            word-break: break-word;
            font-size: 14px;
            margin: 20px 0;
        }

        .link-box a {
            color: #EC2D01;
            text-decoration: none;
            font-weight: bold;
        }

        .warning {
            background-color: #fff8e6;
            border-left: 4px solid #f39c12;
            padding: 20px;
            border-radius: 6px;
            margin-top: 20px;
        }

        .warning h3 {
            margin-top: 0;
            color: #f39c12;
        }

        .warning ul {
            padding-left: 20px;
            color: #555;
        }

        .footer {
            background-color: #f4f4f4;
            padding: 20px;
            text-align: center;
            color: #999;
            font-size: 12px;
        }
    </style>
</head>
<body>

<div class="container">

    <div class="header">
        <h1>Reset Your Password</h1>
    </div>

    <div class="content">

        <div class="icon">
            🔒
        </div>

        <div class="message">
            Hi <strong>${firstName}</strong>,
        </div>

        <div class="message">
            We received a request to reset the password for your ReNexa account.
        </div>

        <div class="message">
            Click the link below to reset your password:
        </div>

        <div class="link-box">
            <a href="<%= resetUrl %>">${resetUrl}</a>
        </div>

        <div class="message">
            <strong>This link expires in 10 minutes.</strong>
        </div>

        <div class="warning">
            <h3>Important</h3>
            <ul>
                <li>This reset link can only be used once.</li>
                <li>If you didn't request a password reset, you can safely ignore this email.</li>
                <li>Your password will remain unchanged until you create a new one.</li>
            </ul>
        </div>

        <div class="message">
            If you have any questions or need assistance, feel free to contact our support team.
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

