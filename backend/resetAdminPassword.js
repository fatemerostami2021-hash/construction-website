require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

async function run() {
  try {
    console.log('در حال اتصال به:', process.env.MONGODB_URI);
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('اتصال موفق به MongoDB برقرار شد');
    console.log('');

    const user = await User.findOne({ username: 'fatemeh' });
    if (!user) {
      console.log('کاربر fatemeh پیدا نشد.');
      return;
    }

    const looksHashed = /^\$2[aby]\$/.test(user.password || '');
    console.log('طول پسورد ذخیره‌شده:', (user.password || '').length);
    console.log('آیا شبیه هش bcrypt است؟', looksHashed ? 'بله' : 'خیر - احتمالا متن ساده یا خراب بوده');
    console.log('');

    const matchesNow = looksHashed ? await user.comparePassword('pass987') : (user.password === 'pass987');
    console.log('آیا pass987 همین الان match میکند؟', matchesNow ? 'بله' : 'خیر');
    console.log('');

    user.password = 'pass987';
    await user.save();
    console.log('پسورد کاربر fatemeh با موفقیت به pass987 ریست شد');

    const verify = await User.findOne({ username: 'fatemeh' });
    const finalCheck = await verify.comparePassword('pass987');
    console.log('تایید نهایی:', finalCheck ? 'درست است' : 'هنوز مشکل دارد');

  } catch (err) {
    console.error('خطا:', err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

run();
