const express = require("express");
const app = express();
app.use(express.json());

app.post("/webhook", (request, response) => {
  const intentName = request.body.queryResult.intent.displayName;

  // ❗️❗️ แก้ตรงนี้เป็นชื่อ Intent ของคุณ
  if (intentName === "BMI-custom-yes") { 
    const weight = request.body.queryResult.parameters.weight;
    const height = request.body.queryResult.parameters.height;
    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    let resultText = `ค่า BMI ของคุณคือ ${bmi} `;
    if (bmi < 18.5) { resultText += "น้ำหนักน้อยเกินไปครับ"; }
    else if (bmi < 23) { resultText += "น้ำหนักปกติ สุขภาพดีครับ"; }
    else if (bmi < 25) { resultText += "เริ่มมีภาวะน้ำหนักเกินแล้วนะครับ"; }
    else if (bmi < 30) { resultText += "อยู่ในเกณฑ์อ้วนระดับที่ 1 ครับ"; }
    else { resultText += "อยู่ในเกณฑ์อ้วนระดับที่ 2 ครับ"; }
    const jsonResponse = { fulfillmentMessages: [{ text: { text: [resultText] } }] };
    response.json(jsonResponse);
  } else {
    response.json({ fulfillmentMessages: [{ text: { text: ["ขออภัย ฉันไม่เข้าใจ"] } }] });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => { console.log(`Server is running on port ${PORT}`); });
