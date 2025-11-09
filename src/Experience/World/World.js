import * as THREE from 'three'
import Experience from '../Experience.js'
import Floor from './Floor.js'
import Fox from './Fox.js'
import Environment from './Environment.js'

export default class World {
  constructor() {
    this.experience = new Experience()
    this.scene = this.experience.scene
    //console.log('World Created')
    this.resources = this.experience.resources

    //this.testMesh = new THREE.Mesh(
      //new THREE.BoxGeometry(1, 1, 1),
      //new THREE.MeshBasicMaterial({ color: 0x888888 })
    //)
    //this.testMesh.position.set(0, 0.5, 0)
    //this.scene.add(this.testMesh)

    // Wait for resources then create things that rely on them
    this.resources.on('ready', () => {
      // floor should exist before environment so updateMaterials affects it
      this.floor = new Floor()
      this.fox = new Fox()
      this.environment = new Environment()
    })
  }

  update() {
    if (this.fox) this.fox.update()
  }
}
