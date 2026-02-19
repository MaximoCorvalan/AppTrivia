const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Para que Metro acepte archivos .db como assets
config.resolver.assetExts.push("db");

module.exports = config;
