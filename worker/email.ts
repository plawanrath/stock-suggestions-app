import nodemailer from 'nodemailer';

export async function sendNewsletter(subscribers: string[], data: any) {
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: false, // true for 465, false for other ports
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });

    const stockHtml = data.stocks.map((s: any) => `
    <div style="margin-bottom: 20px; padding: 15px; border: 1px solid #ddd; border-radius: 5px;">
      <h3 style="color: #2c3e50;">${s.ticker} - ${s.name}</h3>
      <p><strong>Sentiment:</strong> ${s.sentiment}</p>
      <p>${s.summary}</p>
    </div>
  `).join('');

    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #333;">Daily Stock Suggestions</h1>
      <p>Here are the top stocks discussed on Reddit today:</p>
      
      ${stockHtml}
      
      <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
        <p><strong>Overall Market Sentiment:</strong> ${data.market_sentiment}</p>
      </div>
    </div>
  `;

    for (const email of subscribers) {
        try {
            await transporter.sendMail({
                from: process.env.SMTP_FROM || '"Stock Bot" <noreply@example.com>',
                to: email,
                subject: `Daily Stock Suggestions - ${new Date().toLocaleDateString()}`,
                html: html,
            });
            console.log(`Email sent to ${email}`);
        } catch (error) {
            console.error(`Failed to send email to ${email}:`, error);
        }
    }
}
