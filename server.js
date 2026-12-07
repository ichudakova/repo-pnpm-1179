const fs = require('fs');
const s = require('http').createServer((req, res) => res.end('ok2'));
const p = process.env.SOCKET;
if (p) {
  try { fs.unlinkSync(p); } catch (e) {}
  s.listen(p, () => fs.chmodSync(p, 0o660));
} else {
  s.listen(process.env.PORT);
}
