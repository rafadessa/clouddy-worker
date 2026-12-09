export default {
  async email(message, env, ctx) {
    await message.forward("seuemail@gmail.com");
    const raw = await new Response(message.raw).text();
    await fetch('https://bot-streaming-jose-api.celuyv.easypanel.host/api/webhooks/clouddy-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-clouddy-secret': 'clouddy_jose_secret_2026',
      },
      body: JSON.stringify({
        to: message.to,
        from: message.from,
        subject: message.headers.get('subject') || '',
        raw,
      }),
    });
  },
};