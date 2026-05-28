/** @type {import('next').NextConfig} */

const nextConfig = {
	reactCompiler: true,
	images: {
		remotePatterns: [{ protocol: 'https', hostname: 'webcademy.ru' }],
	},
};

export default nextConfig;
