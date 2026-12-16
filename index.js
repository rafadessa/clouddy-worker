export default {
  async email(message, env, ctx) {
    const raw = await new Response(message.raw).text();
    const payload = JSON.stringify({
      to: message.to,
      from: message.from,
      subject: message.headers.get('subject') || '',
      raw,
    });

    const webhookUrls = [
      'https://bot-streaming-jose-api.celuyv.easypanel.host/api/webhooks/clouddy-email',
      'https://bot-streaming-bot-sigma-apii.celuyv.easypanel.host/api/webhooks/clouddy-email',
    ];

    await Promise.allSettled(
      webhookUrls.map((url) =>
        fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-clouddy-secret': 'clouddy_jose_secret_2026',
          },
          body: payload,
        })
      )
    );
  },
};