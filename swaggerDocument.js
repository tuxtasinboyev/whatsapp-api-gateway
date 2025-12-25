const swaggerDocument = {
    openapi: '3.0.0',
    info: {
        title: 'WhatsApp API Gateway',
        version: '1.0.0',
        description: 'Professional API for sending WhatsApp messages',
    },
    paths: {
        '/send-message': {
            post: {
                summary: 'Send a WhatsApp message',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    number: { type: 'string', example: '998901234567' },
                                    message: { type: 'string', example: 'Hello from API!' }
                                },
                                required: ['number', 'message']
                            }
                        }
                    }
                },
                responses: {
                    200: { description: 'Message sent successfully' },
                    400: { description: 'Invalid parameters' },
                    404: { description: 'Number not found' },
                    500: { description: 'Server error' }
                }
            }
        }
    }
};

module.exports = swaggerDocument; 