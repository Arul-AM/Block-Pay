function generateUID() {
    const random = Math.floor(10000 + Math.random() * 90000);
    return "BP" + random;
}

module.exports = generateUID;