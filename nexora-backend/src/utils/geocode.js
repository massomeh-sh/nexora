// utils/geocode.js
async function geocodeAddress({ province, city, address }) {
    try {
        const query = `${province}، ${city}، ${address}`;
        const url = `https://api.neshan.org/v6/geocoding?address=${encodeURIComponent(query)}`;

        const res = await fetch(url, {
            headers: { "Api-Key": process.env.NESHAN_SERVICE_KEY },
        });
        if (!res.ok) return null;

        const data = await res.json();
        if (data.status !== "OK" || !data.location) return null;

        return { lat: data.location.y, lng: data.location.x };
    } catch (err) {
        console.error("geocode error:", err.message);
        return null;
    }
}

module.exports = { geocodeAddress };