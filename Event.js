class Event {
    constructor( name, type, date, time, repeat, priority, colour) {
        this.name = name;
        this.date = date;
        this.type = type;
        this.time = time;
        this.repeat = repeat;
        this.priority = priority;
        this.colour = colour;
    }
    getName() {
        return this.name;
    }

    setName(value) {
        this.name = value;
    }

    getDate() {
        return this.date;
    }

    setDate(value) {
        this.date = value;
    }

    getType() {
        return this.type;
    }

    setType(value) {
        this.type = value;
    }

    getTime() {
        return this.time;
    }

    setTime(value) {
        this.time = value;
    }

    getRepeat() {
        return this.repeat;
    }

    setRepeat(value) {
        this.repeat = value;
    }

    getPriority() {
        return this.priority;
    }

    setPriority(value) {
        this.priority = value;
    }

    getColour() {
        return this.colour;
    }

    setColour(value) {
        this.colour = value;
    }
}
export default Event;