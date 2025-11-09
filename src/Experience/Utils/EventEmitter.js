export default class EventEmitter {
    constructor() {
        this.callbacks = {}
        this.callbacks.base = {}        
    }

    //Listen to one or more events
    on(_names, callback) {
        const names = _names.split(' ')
        for (const name of names) {
            if (!this.callbacks.base[name]) {
                this.callbacks.base[name] = []
            }
            this.callbacks.base[name].push(callback)
        }
    }   

    //Remove Listener
    off(_names) {
        const names = _names.split(' ')
        for (const name of names) {
            // if there's no listener list for this name, skip
            if (!this.callbacks.base[name]) continue
            delete this.callbacks.base[name]
        }
    }

    //Trigger event listeners (preferred name: trigger)
    trigger(_names, _args) {
        const names = _names.split(' ')
        for (const name of names) {
            const callbacks = this.callbacks.base[name]
            if (callbacks) {
                callbacks.forEach((cb) => cb(_args))
            }
        }
    }

    // Backwards compatible alias (some files use `triggers`)
    triggers(...args) {
        return this.trigger(...args)
    }
}
