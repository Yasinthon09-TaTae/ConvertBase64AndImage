const fs = require("fs");
const outputPath = "output.png"; // เปลี่ยนเป็น path ที่คุณต้องการบันทึกรูป


let base64 = `Example base64 string here`; // Replace with your actual base64 string

if (base64.includes(",")) {
  base64 = base64.split(",")[1];
}

const buffer = Buffer.from(base64, "base64");

fs.writeFileSync(outputPath, buffer);
console.log("Done!");