"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sightingRules = void 0;
const Captured_1 = require("@civ-clone/core-city/Rules/Captured");
const Created_1 = require("@civ-clone/core-city/Rules/Created");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const Transferred_1 = require("@civ-clone/core-city/Rules/Transferred");
const VisibilityChanged_1 = require("@civ-clone/core-player-world/Rules/Player/VisibilityChanged");
const sightings_1 = require("./sightings");
/**
 * The rules that keep a `Sighting` for every city a player has seen (`sightings`), with ids under `prefix`: a city
 *  founded, handed over or taken where a player has seen its tile, and a tile with a city on it discovered
 *  (`<prefix>:city/created/sighting`, `<prefix>:city/transferred/sighting`, `<prefix>:city/captured/sighting` and
 *  `<prefix>:player/visibility-changed/sighting`).
 */
const sightingRules = (prefix, dependencies) => {
    const { cityAppeared, tileDiscovered } = (0, sightings_1.default)(dependencies);
    return [
        new Created_1.default(`${prefix}:city/created/sighting`, new Effect_1.default((city) => cityAppeared(city))),
        new Transferred_1.default(`${prefix}:city/transferred/sighting`, new Effect_1.default((city) => cityAppeared(city))),
        new Captured_1.default(`${prefix}:city/captured/sighting`, new Effect_1.default((city) => cityAppeared(city))),
        new VisibilityChanged_1.default(`${prefix}:player/visibility-changed/sighting`, new Effect_1.default(tileDiscovered)),
    ];
};
exports.sightingRules = sightingRules;
exports.default = exports.sightingRules;
//# sourceMappingURL=sightingRules.js.map