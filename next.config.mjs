/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    // FONTOS: Ha alkonyvtárba telepíted (pl bthamas.hu/pixi), ezt be kell állítani!
    // basePath: '/pixi',
    images: {
        unoptimized: true,
    },
};

export default nextConfig;
