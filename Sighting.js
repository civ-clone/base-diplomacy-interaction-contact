"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sighting = void 0;
const Interaction_1 = require("@civ-clone/core-diplomacy/Interaction");
/**
 * `seer()` has learned of `seen()` without the two meeting: it has seen a city of theirs, say. It's one-way, as an
 *  `Embassy` is: `seen()` has learned nothing of `seer()`. Unlike a `Contact`, it isn't contact, so talks and
 *  treaties don't follow from it; it's kept so that who knows of whom outlives a save (civ-clone/web-renderer#955).
 *  `Interaction.players()` has no order, hence the two accessors.
 */
class Sighting extends Interaction_1.default {
    constructor(seer, seen, ...args) {
        super(seer, seen, ...args);
        this._seer = seer;
        this._seen = seen;
        this.addKey('seer', 'seen');
    }
    seer() {
        return this._seer;
    }
    seen() {
        return this._seen;
    }
}
exports.Sighting = Sighting;
exports.default = Sighting;
//# sourceMappingURL=Sighting.js.map