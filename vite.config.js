import { basename } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imageSizeFromFile } from 'image-size/fromFile'

// Image dimensions
function collectionImages() {
  return {
    name: 'collection-images',
    enforce: 'pre',
    async load(id) {
      const [file, query] = id.split('?')
      if (!new URLSearchParams(query).has('collection-image')) return null

      this.addWatchFile(file)
      const { width, height, orientation } = await imageSizeFromFile(file)
      const rotated = orientation >= 5 && orientation <= 8
      const size = { width: rotated ? height : width, height: rotated ? width : height }

      return `import src from ${JSON.stringify('./' + basename(file) + '?url')}
export default { src, ...${JSON.stringify(size)} }`
    },
  }
}

export default defineConfig({
  plugins: [collectionImages(), react()],
})
