import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import EventEmitter from './EventEmitter.js'

export default class Resources extends EventEmitter {
  constructor(sources = []) {
    super()
    this.sources = sources
    this.items = {}
    this.toLoad = this.sources.length
    this.loaded = 0

    this.setLoaders()
    this.startLoading()
  }

  setLoaders() {
    this.loaders = {}
    this.loaders.gltfLoader = new GLTFLoader()
    this.loaders.textureLoader = new THREE.TextureLoader()
    this.loaders.cubeTextureLoader = new THREE.CubeTextureLoader()
  }

  startLoading() {
    for (const source of this.sources) {
      if (source.type === 'gltfModel') {
        this.loaders.gltfLoader.load(source.path,
          file => this.sourceLoaded(source, file),
          undefined,
          err => console.error('gltf load error', err)
        )
      } else if (source.type === 'texture') {
        this.loaders.textureLoader.load(source.path,
          file => this.sourceLoaded(source, file),
          undefined,
          err => console.error('texture load error', err)
        )
      } else if (source.type === 'cubeTexture') {
        // cube textures expect array of 6 paths
        if (Array.isArray(source.path)) {
          this.loaders.cubeTextureLoader.load(source.path, file => this.sourceLoaded(source, file))
        } else {
          // fallback: single folder path (not used here)
          this.loaders.cubeTextureLoader.load(source.path, file => this.sourceLoaded(source, file))
        }
      }
    }
  }

  sourceLoaded(source, file) {
    this.items[source.name] = file
    this.loaded++
    if (this.loaded === this.toLoad) {
      this.trigger('ready')
    }
  }
}
