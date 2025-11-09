import * as THREE from 'three'
import Sizes from './Utils/Sizes.js'
import Time from './Utils/Time.js'
import Resources from './Utils/Resources.js'
import sources from './sources.js'
import Camera from './Camera.js'
import Renderer from './Renderer.js'
import World from './World/World.js'
import Debug from './Utils/Debug.js'

let instance = null

export default class Experience {
  constructor(canvas) {
    
    if (instance) return instance
    instance = this

    // Setup core systems
    this.canvas = canvas
    this.debug = new Debug()
    this.sizes = new Sizes()
    this.time = new Time()
    this.scene = new THREE.Scene()
    this.resources = new Resources(sources)

    // instantiate systems that rely on other pieces
    this.camera = new Camera()
    this.renderer = new Renderer()
    this.world = new World()

    // events
    this.sizes.on('resize', () => this.resize())
    this.time.on('tick', () => this.update())

    // cleanup when resources ready often used in more complex flows; here resources load independently
    return instance
  }

  resize() {
    this.camera.resize()
    this.renderer.resize()
  }

  update() {
    this.camera.update()
    this.world.update()
    this.renderer.update()
  }

  destroy() {
    // stop listening
    this.sizes.off('resize')
    this.time.off('tick')

    // traverse scene and dispose resources (basic)
    this.scene.traverse((child) => {
      if (child.isMesh) {
        child.geometry?.dispose()
        if (child.material) {
          const mat = child.material
          for (const key in mat) {
            const value = mat[key]
            if (value && typeof value.dispose === 'function') {
              value.dispose()
            }
          }
          mat.dispose?.()
        }
      }
    })

    // dispose renderer
    this.renderer.instance?.dispose()

    // dispose debug GUI
    this.debug.destroy?.()
  }
}
