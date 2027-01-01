// Real-life example
// मान लीजिए आपने किसी website पर Login किया।
// 1. आप Email और Password से Login करते हैं।
// 2. Server आपका Login verify करता है।
// 3. Server Browser को Cookie भेजता है।
// 4. Browser Cookie को save कर लेता है।
// 5. अगली बार आप उसी website पर जाते हैं।
// 6. Browser automatically Cookie Server को भेजता है।
// 7. Server पहचान लेता है कि आप पहले से Login हैं।
// इस तरह आपको हर बार Login करने की जरूरत नहीं पड़ती (जब तक Cookie या Session valid है)।

// ध्यान रखें: Browser Cookie को अपने आप भेजता है, यदि Cookie की domain, path, security और other conditions match करती हैं।

// maxAge	    Cookie कितने समय तक valid रहेगी (milliseconds)
// httpOnly	    JavaScript से Cookie access नहीं कर सकते
// secure	    HTTPS पर ही Cookie भेजी जाएगी
// sameSite	    Cross-site requests में Cookie भेजने के नियम
// path	        Cookie किन URL paths पर भेजी जाएगी
// domain	    Cookie किस domain के लिए है
// expires	    Cookie की expiry date

import cookieParser from "cookie-parser";
import express from "express";

let app = express();

app.use(cookieParser());
app.get("/setcookie", (req, res) => {
  res.cookie("username", "parag", {
    httpOnly: true,
    // maxAge: 1000,
  });

  res.send("cookies set ");
});

app.get("/getcookie", (req, res) => {
  let coo = req.cookies;
  res.send(coo);
});

app.get("/deletecookie", (req, res) => {
  res.clearCookie("username");
  res.send("cookie deleted");
});

app.listen(3001);
