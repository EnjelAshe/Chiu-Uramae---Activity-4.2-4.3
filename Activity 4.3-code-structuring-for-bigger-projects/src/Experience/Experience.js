import * as THREE from 'three'
import Sizes from './Utils/Sizes.js'
import Time from './Utils/Time.js'
import Camera from './Camera.js'
import Renderer from './Renderer.js'
import World from './World/World.js'
import Resources from './Utils/Resources.js'
import sources from './sources.js'
import Debug from './Utils/Debug.js'

let instance = null

export default class Experience {
    constructor(canvas) {
        // Singleton pattern
        if (instance) return instance
        instance = this

        // Global access
        window.experience = this

        // Options
        this.canvas = canvas

        // Setup
        this.debug = new Debug()
        this.sizes = new Sizes()
        this.time = new Time()
        this.scene = new THREE.Scene()
        this.resources = new Resources(sources)
        this.camera = new Camera()
        this.renderer = new Renderer()
        this.world = new World()

        // Resize event
        this.sizes.on('resize', () => {
            this.resize()
        })

        // Tick event
        this.time.on('tick', () => {
            this.update()
        })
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

    /**
     * Destroy the whole Experience properly
     * Cleans up listeners, GPU data, controls, renderer, and debug UI
     */
    destroy() {
        console.log('Destroying experience...')

        // 1️. Stop events
        this.sizes.off('resize')
        this.time.off('tick')

        // 2️. Dispose of all objects in the scene
        this.scene.traverse((child) => {
            if (child instanceof THREE.Mesh) {
                // Dispose geometry
                child.geometry.dispose()

                // Dispose all materials and textures safely
                for (const key in child.material) {
                    const value = child.material[key]
                    if (value && typeof value.dispose === 'function') {
                        value.dispose()
                    }
                }
            }
        })

        // 3️. Dispose OrbitControls (if used)
        if (this.camera.controls) {
            this.camera.controls.dispose()
        }

        // 4️. Dispose renderer (WebGL context)
        if (this.renderer && this.renderer.instance) {
            this.renderer.instance.dispose()
        }

        // 5️. Dispose the debug UI if active
        if (this.debug.active) {
            this.debug.ui.destroy()
        }

        console.log('Experience destroyed successfully')
    }
}
