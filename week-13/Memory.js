export class Memory {
    constructor(place, story) {
        this.place = place;
        this.story = story;
        this.opened = 0;
    }

    open() {
        this.opened++;
        return this.story;
    }

    countText() {
        return "flipped " + this.opened + " times";
    }
}
