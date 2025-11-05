import * as dat from 'lil-gui'

export default class Debug {
    constructor() {
        this.active = window.location.hash === '#debug'

        if (this.active) {
            console.log('🧩 Debug UI active')

            this.ui = new dat.GUI()
        }
    }
}
