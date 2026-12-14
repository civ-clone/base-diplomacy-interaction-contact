"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeSighting = void 0;
const Sighting_1 = require("./Sighting");
/**
 * `seer` learns of `seen`, and the `Sighting` is answered. There is only ever one each way, so one `seer` already has
 *  is answered instead of making another; `seen` learning of `seer` is another `Sighting`.
 */
const makeSighting = (interactionRegistry, seer, seen, ...args) => {
    const existing = interactionRegistry
        .getByPlayers(seer, seen)
        .find((interaction) => interaction instanceof Sighting_1.default && interaction.seer() === seer);
    if (existing !== undefined) {
        return existing;
    }
    const sighting = new Sighting_1.default(seer, seen, ...args);
    interactionRegistry.register(sighting);
    return sighting;
};
exports.makeSighting = makeSighting;
exports.default = exports.makeSighting;
//# sourceMappingURL=makeSighting.js.map