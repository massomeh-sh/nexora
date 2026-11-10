const fs = require('fs');
const upload = require('./upload');

const uploadReviewImages = (req, res, next) => {
    upload.array('images', 3)(req, res, (err) => {
        if (!err) return next();

        let message = err.message;
        if (err.code === 'LIMIT_FILE_SIZE') message = 'حجم هر عکس حداکثر ۵ مگابایت است';
        if (err.code === 'LIMIT_UNEXPECTED_FILE' || err.code === 'LIMIT_FILE_COUNT') {
            message = 'حداکثر ۳ عکس می‌توانید ارسال کنید';
        }

        res.status(400);
        next(new Error(message));
    });
};

// حذف عکس‌های آپلودشده وقتی ثبت نظر شکست می‌خوره
const removeFiles = (files = []) => {
    files.forEach((f) => fs.unlink(f.path, () => { }));
};

module.exports = { uploadReviewImages, removeFiles };