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

  const categoriesHtml = data.categories.map((cat: any) => `
    <div style="margin-bottom: 30px;">
        <h2 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px;">${cat.name}</h2>
        ${cat.stocks.map((s: any) => `
            <div style="margin-bottom: 15px; padding: 15px; background-color: #f9f9f9; border-left: 4px solid ${s.sentiment.toLowerCase().includes('bullish') ? '#2ecc71' : s.sentiment.toLowerCase().includes('bearish') ? '#e74c3c' : '#95a5a6'}; border-radius: 4px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
                    <h3 style="margin: 0; color: #34495e;">${s.ticker} <span style="font-weight: normal; font-size: 0.9em; color: #7f8c8d;">- ${s.name}</span></h3>
                    <span style="font-size: 0.8em; padding: 3px 8px; border-radius: 12px; background-color: ${s.sentiment.toLowerCase().includes('bullish') ? '#d5f5e3' : s.sentiment.toLowerCase().includes('bearish') ? '#fadbd8' : '#eaeded'}; color: ${s.sentiment.toLowerCase().includes('bullish') ? '#196f3d' : s.sentiment.toLowerCase().includes('bearish') ? '#943126' : '#5f6a6a'};">${s.sentiment}</span>
                </div>
                <p style="margin: 5px 0 0 0; color: #555; line-height: 1.5;">${s.summary}</p>
            </div>
        `).join('')}
    </div>
    `).join('');

  const html = `
    <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
      <div style="text-align: center; padding: 20px 0; border-bottom: 1px solid #eee;">
        <h1 style="color: #2c3e50; margin: 0;">Daily Stock Suggestions</h1>
        <p style="color: #7f8c8d; margin-top: 5px;">Top Reddit discussions from the last 24 hours</p>
      </div>
      
      <div style="padding: 20px 0;">
        ${categoriesHtml}
      </div>
      
      <div style="margin-top: 30px; padding: 20px; background-color: #f0f3f4; border-radius: 5px;">
        <h3 style="margin-top: 0; color: #2c3e50;">Market Sentiment</h3>
        <p style="margin-bottom: 0;">${data.market_sentiment}</p>
      </div>
      
      <div style="text-align: center; margin-top: 30px; font-size: 0.8em; color: #999;">
        <p>This is an automated analysis. Do your own due diligence.</p>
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
