export default async function handler(req, res) {
  // Stub: here you'd create a payment intent with Stripe or handle Paysera notifications.
  // DO NOT store secret keys in frontend. Use environment variables on your host.
  if (req.method === 'POST') {
    // Example: receive order and respond success
    const order = req.body;
    console.log('Received order (stub):', order);
    return res.status(200).json({ ok: true, id: Date.now() });
  }
  res.status(405).json({ error: 'Method not allowed' });
}
