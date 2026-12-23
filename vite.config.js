import configVue from 'vite-preset/vue'
import mkon from 'mkon/vite-plugin-mkon'

export default configVue({
    entry: {
        index: 'src/index.js',
        'vite-plugin-mkon': 'src/vite-plugin-mkon.js'
    },
    plugins: [
        mkon(),
    ],
})
