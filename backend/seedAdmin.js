// یک‌بار اجرا کنید: node seedAdmin.js
// این اسکریپت با همون MONGODB_URI که در .env تعریف شده (لوکال) کانکت میشه
// و کاربر ادمین fatemeh/pass987 رو در همون دیتابیس لوکال می‌سازه.

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User'); // اگر مسیر مدل فرق می‌کند، این خط را اصلاح کنید

async function run() {
  try {
    console.log('در حال اتصال به:', process.env.MONGODB_URI);
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ به MongoDB وصل شد');

    const existing = await User.findOne({ username: 'fatemeh' });
    if (existing) {
      console.log('⚠️  کاربر "fatemeh" از قبل در این دیتابیس وجود دارد. کاری انجام نشد.');
      console.log('    (اگر پسورد یادتان نیست، همین اسکریپت را با تغییر خط پایین به‌روزرسانی کنید)');
    } else {
      await User.create({ username: 'fatemeh', password: 'pass987', role: 'admin' });
      console.log('✅ کاربر ادمین ساخته شد: fatemeh / pass987');
    }
  } catch (err) {
    console.error('❌ خطا در ساخت ادمین:', err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

run();