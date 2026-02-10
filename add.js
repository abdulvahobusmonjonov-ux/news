const fs = require("fs");
const path = "./news.json"; 

const [, , id, title, text] = process.argv;

if (!id || !title || !text) {
  console.log("❌ Xato! To‘g‘ri ishlatish:");
  console.log('node add.js id "sarlavha" "matn"');
  process.exit(1);
}

// JSON faylni o‘qish
fs.readFile(path, "utf-8", (err, data) => {
  if (err) {
    console.log("❌ news.json topilmadi. Iltimos, fayl shu papkada bo‘lsin!");
    return;
  }

  let news = [];
  if (data.trim() !== "") {
    try {
      news = JSON.parse(data);
    } catch {
      console.log("❌ news.json ichida xato mavjud");
      return;
    }
  }

  
  const exists = news.find(n => n.id === Number(id));
  if (exists) {
    console.log(`❌ Bu ID (${id}) allaqachon mavjud!`);
    return;
  }


  const newNews = {
    id: Number(id),
    title,
    text
  };

  news.push(newNews);

 
  fs.writeFile(path, JSON.stringify(news, null, 2), (err) => {
    if (err) {
      console.log("❌ JSON ga yozishda xato");
      return;
    }
    console.log(`✅ Yangilik qo‘shildi! `);
    console.log(`qoshilgan yangilik aydisi ${id}`);
  });
});
``