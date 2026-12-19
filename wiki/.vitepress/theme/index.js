import 'beercss/dist/cdn/beer.min.css'
import 'viewerjs/dist/viewer.min.css'
import './custom.css'
import imageViewer from 'vitepress-plugin-image-viewer'
import vImageViewer from 'vitepress-plugin-image-viewer/lib/vImageViewer.vue'
import { useRoute } from 'vitepress'
import Layout from './Layout.vue'

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('vImageViewer', vImageViewer)
  },
  setup() {
    imageViewer(useRoute(), '.vp-doc', {
      filter: img => !img.matches('.wiki-intro-logo, .inline, .cosmetic-bottom')
    })
  }
}
