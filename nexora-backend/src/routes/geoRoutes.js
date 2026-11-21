const express = require("express");
const router = express.Router();

const NESHAN = "https://api.neshan.org";
const headers = () => ({ "Api-Key": process.env.NESHAN_SERVICE_KEY });

// جستجو با آدرس: /api/geo/search?address=یزد
router.get("/search", async (req, res) => {
    try {
        const { address } = req.query;
        if (!address) return res.status(400).json({ message: "address لازم است" });
        const json = encodeURIComponent(JSON.stringify({ address }));
        const r = await fetch(`${NESHAN}/geocoding/v1?json=${json}`, { headers: headers() });
        const data = await r.json();
        res.status(r.status).json(data);
    } catch (e) {
        res.status(500).json({ message: "خطا در جستجو" });
    }
});

// آدرس از مختصات: /api/geo/reverse?lat=..&lng=..
router.get("/reverse", async (req, res) => {
    try {
        const { lat, lng } = req.query;
        if (!lat || !lng) return res.status(400).json({ message: "lat و lng لازم است" });
        const r = await fetch(`${NESHAN}/v5/reverse?lat=${lat}&lng=${lng}`, { headers: headers() });
        const data = await r.json();
        res.status(r.status).json(data);
    } catch (e) {
        res.status(500).json({ message: "خطا در دریافت آدرس" });
    }
});

module.exports = router;