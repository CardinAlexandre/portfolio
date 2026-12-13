import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ isSsrBuild }) => ({
	plugins: [react()],
	build: {
		// Pas d'image en data: URI, la CSP du site les refuse.
		assetsInlineLimit: 0,
		copyPublicDir: !isSsrBuild,
	},
}));
