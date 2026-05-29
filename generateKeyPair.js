const fs = require('fs');
const crypto = require('crypto');

const keyPair = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: {
        type: 'pkcs1',
        format: 'pem'
    },
    privateKeyEncoding: {
        type: 'pkcs8',
        format: 'pem',
        cipher: 'aes-256-cbc',
        passphrase: 'vienna'
    }
});

fs.writeFileSync("public_key.pub", keyPair.publicKey);
fs.writeFileSync("private_key.pem", keyPair.privateKey);