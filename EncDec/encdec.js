import crypto from "crypto";
import express from "express";
import path from "path";

const secret_key = crypto.randomBytes(32);
const algorithm = "aes-256-gcm";

export const enc = (data) => {
  const iv = crypto.randomBytes(12);

  const cipher = crypto.createCipheriv(algorithm, secret_key, iv);

  let encrypted = cipher.update(data, "utf-8", "hex");

  encrypted += cipher.final("hex");

  const auth = cipher.getAuthTag();

  return {
    iv: iv.toString("hex"),
    encryptedData: encrypted,
    auth: auth.toString("hex"),
  };
};

export const dec = (encryptedData, auth, iv) => {
  const decipher = crypto.createDecipheriv(
    algorithm,
    secret_key,
    Buffer.from(iv, "hex"),
  );

  decipher.setAuthTag(Buffer.from(auth, "hex"));

  let decrypted = decipher.update(encryptedData, "hex", "utf-8");

  decrypted += decipher.final("utf-8");

  return decrypted;
};

const app = express();
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(path.join(import.meta.dirname, "..", "public", "session.html"));
});
app.get("/dec", (req, res) => {
  const { encryptedData, auth, iv } = req.query;
  const decrypted = dec(encryptedData, auth, iv);
  const data = JSON.parse(decrypted);
  res.json(data);
});

app.post("/submit", (req, res) => {
  const { username, password } = req.body;

  const opt = enc(JSON.stringify({ username, password }));

  res.send(`
    <pre>${JSON.stringify(opt, null, 2)}</pre>
    <div>
      <a href="/dec?encryptedData=${opt.encryptedData}&auth=${opt.auth}&iv=${opt.iv}">
        GO to decrypt
      </a>
    </div>
  `);
});

app.listen(3001);
