import { resolve } from 'node:path'

export default {
    base: './',
    build: {
        rollupOptions: {
            input: {
                main: resolve(import.meta.dirname, 'index.html'),
                developer: resolve(import.meta.dirname, 'developer/index.html')
            }
        }
    }
}
