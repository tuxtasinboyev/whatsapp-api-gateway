const express = require('express');
const router = express.Router();

module.exports = (sock) => {

    /**
     * @openapi
     * /send-message:
     * post:
     * summary: Send a WhatsApp message
     */
    router.post('/send-message', async (req, res) => {
        const { number, message } = req.body;

        if (!sock) return res.status(503).json({ error: "WhatsApp not connected" });
        if (!number || !message) return res.status(400).json({ error: "Number and message are required" });

        try {
            let formattedNumber = number.replace(/[^\d]/g, '') + '@s.whatsapp.net';
            const [result] = await sock.onWhatsApp(formattedNumber);

            if (result && result.exists) {
                await sock.sendMessage(formattedNumber, { text: message });
                console.log(`✅ Message sent successfully to: ${formattedNumber}`);
                res.json({ success: true, message: `Sent to ${formattedNumber}` });
            } else {
                console.log(`❌ Error: ${number} is not registered.`);
                res.status(404).json({ error: "Number not registered" });
            }
        } catch (error) {
            console.error("⚠️ Send Error:", error.message);
            res.status(500).json({ error: "Internal error", details: error.message });
        }
    });

    return router;
};