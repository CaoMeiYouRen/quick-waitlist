const { i18n } = require('./next-i18next.config')
/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    optimizeFonts: false,
    images: {
        domains: ["i.ibb.co"],
    },
    i18n
};

module.exports = nextConfig;
