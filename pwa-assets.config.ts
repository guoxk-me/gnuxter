import { defaultAssetName, defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'

// AI modified: keep every install icon reproducible from one vector brand source.
export default defineConfig({
  headLinkOptions: {
    preset: '2023',
  },
  images: ['public/favicon.svg'],
  preset: {
    ...minimal2023Preset,
    // AI modified: regenerate Lite's homepage icon alongside the install icons.
    assetName: (type, size) => type === 'transparent' && size.width === 128
      ? 'icon.png'
      : defaultAssetName(type, size),
    apple: {
      ...minimal2023Preset.apple,
      padding: 0,
      resizeOptions: {
        background: '#18181b',
        fit: 'contain',
      },
    },
    maskable: {
      ...minimal2023Preset.maskable,
      padding: 0,
      resizeOptions: {
        background: '#18181b',
        fit: 'contain',
      },
    },
    transparent: {
      ...minimal2023Preset.transparent,
      sizes: [64, 128, 192, 512],
      padding: 0,
    },
  },
})
