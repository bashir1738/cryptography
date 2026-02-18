const encrypt = text =>
    text.split('').map(c => c.charCodeAt(0).toString(2)).join(' ');

const decrypt = text =>
    text.split(' ').map(b => String.fromCharCode(parseInt(b, 2))).join('');

let message = "bash";
let encrypted = encrypt(message);
let decrypted = decrypt(encrypted);

console.log(encrypted);
console.log(decrypted);
