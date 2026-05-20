const fs = require("fs");

// 👉 path รูปของคุณ
const filePath = "ExampleImage.png"; // เปลี่ยนเป็น path รูปของคุณ

// อ่านไฟล์เป็น buffer
const buffer = fs.readFileSync(filePath);

// แปลงเป็น base64
const base64 = buffer.toString("base64");

// ถ้าอยากได้แบบมี prefix (ใช้ใน HTML)
const mimeType = "image/png"; // เปลี่ยนเป็น png ได้
const base64WithPrefix = `data:${mimeType};base64,${base64}`;

console.log(base64);            // base64 ล้วน
// console.log(base64WithPrefix); // base64 + prefix