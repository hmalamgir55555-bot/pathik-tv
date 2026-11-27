const { RtcTokenBuilder, RtcRole } = require('agora-token');

module.exports = (req, res) => {
  const appId = process.env.AGORA_APP_ID || '4f663705c80b4476a1110ac7d5ffa480';
  const cert = process.env.AGORA_APP_CERT;
  if (!cert) return res.status(500).json({ error: 'AGORA_APP_CERT সেট করা নেই' });

  const channel = String(req.query.channel || '');
  const uid = parseInt(req.query.uid, 10);
  if (!/^[A-Za-z0-9_-]{3,64}$/.test(channel) || !uid || uid < 1) {
    return res.status(400).json({ error: 'channel বা uid ভুল' });
  }

  const ttl = 6 * 3600;
  const token = RtcTokenBuilder.buildTokenWithUid(appId, cert, channel, uid, RtcRole.PUBLISHER, ttl, ttl);
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ token, appId });
};
