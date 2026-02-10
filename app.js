const express = require("express");
const fs = require("fs");
const app = express();

app.get("/news", (req, res) => {
  fs.readFile("./news.json", "utf-8", (err, data) => {
    if (err) {
      res.send("❌ Faylni o‘qishda xatolik yuz berdi");
      return;
    }

    let news = [];
    if (data.trim() !== "") {
      try {
        news = JSON.parse(data);
      } catch {
        res.send("❌ JSON faylda xato mavjud");
        return;
      }
    }

    res.json(news);
  });
});

app.listen(3000, () => {
  console.log("🚀 Server 3000-portda ishlayapti");
});
