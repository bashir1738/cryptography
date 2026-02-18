const createRandomMap = text => {
    const map = {};
    const reverseMap = {};
    for (const char of text) {
        if (!map[char]) {
            let rand;
            do { rand = Math.floor(Math.random() * 500) + 100;} 
                while (Object.values(map).includes(rand));
            map[char] = rand;
            reverseMap[rand] = char;
        }
    }
    return { map, reverseMap };
};

const encrypt = (text, map) =>
    text.split('').map(c => map[c] || c).join(' ');

const decrypt = (encrypted, reverseMap) =>
    encrypted.split(' ').map(n => reverseMap[n] || '?').join('');

const message = "etheeum"; 
const { map, reverseMap } = createRandomMap(message);
const encrypted = encrypt(message, map);
const decrypted = decrypt(encrypted, reverseMap);

console.log(encrypted);
console.log(decrypted);