const fixLogger = require('./fixLogger');
fixLogger();
const pino = require('pino');
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swaggerDocument');
const {startBot} = require('./startBot');
const createMessageRouter = require('./post');

const app = express();
app.use(express.json());
const PORT = 3000;
let sock;

const logger = pino({ level: 'silent' });
logger.child = () => logger;

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));


async function init() {
    try {
        const sock = await startBot().catch(() => { }); 

        app.use('/', createMessageRouter(sock));

        app.listen(PORT, () => {
            process.stdout.write('\x1Bc');
            console.log(`🌐 Server: http://localhost:${PORT}`);
            console.log(`📄 Swagger UI: http://localhost:${PORT}/api-docs`);
        });
    } catch (err) {
        console.error("Botni ishga tushirishda xato:", err);
    }
}

init();