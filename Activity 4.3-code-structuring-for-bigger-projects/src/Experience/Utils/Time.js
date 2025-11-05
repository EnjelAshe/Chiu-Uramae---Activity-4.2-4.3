import EventEmitter from './EventEmitter.js'

export default class Time extends EventEmitter {
    constructor() {
        super()

        // Setup
        this.start = Date.now()
        this.current = this.start
        this.elapsed = 0
        this.delta = 16

        // Start the loop
        this.tick()
    }

    tick() {
        const currentTime = Date.now()
        this.delta = currentTime - this.current
        this.current = currentTime
        this.elapsed = this.current - this.start

        // Trigger 'tick' event
        this.trigger('tick')

        // Loop again
        window.requestAnimationFrame(() => {
            this.tick()
        })
    }
}
