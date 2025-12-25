
function fixLogger() {
    const originalWrite = process.stdout.write;

    process.stdout.write = function (chunk, encoding, callback) {
        const msg = chunk.toString();

        const allowedWords = [
            'Server:',
            'Swagger UI:',
            'connection established',
            'Message sent successfully',
            'New message from',
            'Scan the QR code',
        ];

        const isAllowed = allowedWords.some(word => msg.includes(word));

        if (
            msg.includes('Closing session') ||
            msg.includes('SessionEntry') ||
            msg.includes('<Buffer') ||
            msg.includes('registrationId')
        ) {
            return;
        }

        if (isAllowed || msg.trim().startsWith('\x1Bc')) {
            return originalWrite.apply(process.stdout, arguments);
        }
    };
}

module.exports = fixLogger;