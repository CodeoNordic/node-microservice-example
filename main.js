const http = require('http');
const crypto = require('crypto');

const post = (request, response, handler) => {
    if (request.method !== 'POST') return;

    const data = [];
    request.on('data', chunk => data.push(chunk));

    request.on('end', () => {
        try {
            const body = Buffer.concat(data).toString();
            const json = JSON.parse(body);
            handler(json);
        } catch(err) {
            console.log(err);
            !response.writableEnded && response
                .writeHead(500)
                .end();
        }
    });
}

const server = http.createServer((request, response) => {
    switch(request.url) {
        case '/':
            response.write("The microservice works!");
            return response.end();

        case '/uuid':
            const uuid = crypto.randomUUID();

            response.write(uuid);
            return response.end();

        case '/encrypt':
            return post(request, response, body => {
                const encrypted = crypto.publicEncrypt(
                    body.publicKey,
                    Buffer.from(body.data, 'utf-8')
                );

                response.write(encrypted.toString('base64'));
                response.end();
            });
        
        case '/decrypt':
            return post(request, response, body => {
                const decrypted = crypto.privateDecrypt(
                    {
                        key: body.privateKey,
                        passphrase: body.certificatePassword
                    },
                    Buffer.from(body.data, 'base64')
                );

                response.write(decrypted.toString('utf-8'));
                response.end();
            });
    }

    // 404 by default
    if (!response.writableEnded) {
        response.writeHead(404, "Not found");
        response.end();
    }
});

server.listen(3000);