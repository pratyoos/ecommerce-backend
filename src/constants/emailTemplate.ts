export const emailTemplateForOTP = (otp: number, name: string, email: string): string => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Sole Step Shoe Wear - OTP Verification</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { margin:0; padding:0; background:#f8f9fa; font-family:'Poppins', Arial, sans-serif; color:#333; }
    .email-container { max-width:600px; margin:40px auto; background:#fff; border-radius:12px; overflow:hidden; box-shadow:0 6px 18px rgba(0,0,0,0.1);}
    .header { background:#1b1b1b; color:#fff; text-align:center; padding:30px 20px; }
    .header h1 { margin:0; font-size:28px; letter-spacing:2px; }
    .content { padding:40px 30px; text-align:center; }
    .content h2 { font-size:22px; color:#1b1b1b; margin-bottom:20px; }
    .content p { font-size:16px; color:#555; margin-bottom:30px; line-height:1.5; }
    .otp { display:inline-block; background:#f1f1f1; color:#1b1b1b; font-size:32px; letter-spacing:10px; font-weight:700; padding:15px 50px; border-radius:10px; margin-bottom:30px; }
    .footer { background:#1b1b1b; color:#aaa; text-align:center; padding:20px; font-size:14px; }
    @media screen and (max-width:480px){ .content{padding:30px 20px;} .otp{font-size:24px; letter-spacing:6px; padding:12px 35px;} }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="header"><h1>Sole Step Shoe Wear</h1></div>
    <div class="content">
      <h2>Hello ${name},</h2>
      <p>Use the following One-Time Password (OTP) to verify your account. It is valid for the next 5 minutes. Please do not share it with anyone.</p>
      <div class="otp">${otp}</div>
      <p>Email: <strong>${email}</strong></p>
    </div>
    <div class="footer">&copy; ${new Date().getFullYear()} Sole Step Shoe Wear. All rights reserved.</div>
  </div>
</body>
</html>
`;

export const emailVerifiedTemplate = (name: string): string => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Email Verified - Sole Step Shoe Wear</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { margin:0; padding:0; background:#f8f9fa; font-family:'Poppins', Arial, sans-serif; color:#333; }
    .email-container { max-width:600px; margin:40px auto; background:#fff; border-radius:12px; overflow:hidden; box-shadow:0 6px 18px rgba(0,0,0,0.1);}
    .header { background:#28a745; color:#fff; text-align:center; padding:30px 20px; }
    .header h1 { margin:0; font-size:28px; letter-spacing:2px; }
    .content { padding:40px 30px; text-align:center; }
    .content h2 { font-size:22px; color:#28a745; margin-bottom:20px; }
    .content p { font-size:16px; color:#555; margin-bottom:30px; line-height:1.5; }
    .footer { background:#1b1b1b; color:#aaa; text-align:center; padding:20px; font-size:14px; }
    @media screen and (max-width:480px){ .content{padding:30px 20px;} }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="header"><h1>Sole Step Shoe Wear</h1></div>
    <div class="content">
      <h2>Hi ${name},</h2>
      <p>Your email has been successfully verified! You can now enjoy full access to your account and explore our exclusive collections.</p>
      <p>Thanks for choosing Sole Step Shoe Wear — premium quality you can trust.</p>
    </div>
    <div class="footer">&copy; ${new Date().getFullYear()} Sole Step Shoe Wear. All rights reserved.</div>
  </div>
</body>
</html>
`;

export const orderShippedTemplate = (name: string, productNames: string): string => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Your Order Has Been Shipped - Sole Step Shoe Wear</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { margin:0; padding:0; background:#f8f9fa; font-family:'Poppins', Arial, sans-serif; color:#333; }
    .email-container { max-width:600px; margin:40px auto; background:#fff; border-radius:12px; overflow:hidden; box-shadow:0 6px 18px rgba(0,0,0,0.1);}
    .header { background:#007bff; color:#fff; text-align:center; padding:30px 20px; }
    .header h1 { margin:0; font-size:28px; letter-spacing:2px; }
    .content { padding:40px 30px; text-align:center; }
    .content h2 { font-size:22px; color:#007bff; margin-bottom:20px; }
    .content p { font-size:16px; color:#555; margin-bottom:20px; line-height:1.5; }
    .highlight { color:#007bff; font-weight:700; }
    .footer { background:#1b1b1b; color:#aaa; text-align:center; padding:20px; font-size:14px; }
    @media screen and (max-width:480px){ .content{padding:30px 20px;} }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="header"><h1>Sole Step Shoe Wear</h1></div>
    <div class="content">
      <h2>Your Order is on the Way!</h2>
      <p>Hi <span class="highlight">${name}</span>,</p>
      <p>Your order containing <span class="highlight">${productNames}</span> has been <strong>shipped</strong>. Expect your package soon!</p>
      <p>Thank you for shopping with Sole Step Shoe Wear.</p>
    </div>
    <div class="footer">&copy; ${new Date().getFullYear()} Sole Step Shoe Wear. All rights reserved.</div>
  </div>
</body>
</html>
`;

export const orderDeliveredTemplate = (name: string, productNames: string): string => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Your Order Has Been Delivered - Sole Step Shoe Wear</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { margin:0; padding:0; background:#f8f9fa; font-family:'Poppins', Arial, sans-serif; color:#333; }
    .email-container { max-width:600px; margin:40px auto; background:#fff; border-radius:12px; overflow:hidden; box-shadow:0 6px 18px rgba(0,0,0,0.1);}
    .header { background:#28a745; color:#fff; text-align:center; padding:30px 20px; }
    .header h1 { margin:0; font-size:28px; letter-spacing:2px; }
    .content { padding:40px 30px; text-align:center; }
    .content h2 { font-size:22px; color:#28a745; margin-bottom:20px; }
    .content p { font-size:16px; color:#555; margin-bottom:20px; line-height:1.5; }
    .highlight { color:#28a745; font-weight:700; }
    .footer { background:#1b1b1b; color:#aaa; text-align:center; padding:20px; font-size:14px; }
    @media screen and (max-width:480px){ .content{padding:30px 20px;} }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="header"><h1>Sole Step Shoe Wear</h1></div>
    <div class="content">
      <h2>Your Order Has Been Delivered</h2>
      <p>Hi <span class="highlight">${name}</span>,</p>
      <p>Your order containing <span class="highlight">${productNames}</span> has been <strong>delivered</strong> successfully. We hope you enjoy your purchase!</p>
      <p>Your satisfaction is our priority.</p>
    </div>
    <div class="footer">&copy; ${new Date().getFullYear()} Sole Step Shoe Wear. All rights reserved.</div>
  </div>
</body>
</html>
`;
