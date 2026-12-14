import Captured from '@civ-clone/core-city/Rules/Captured';
import Created from '@civ-clone/core-city/Rules/Created';
import Transferred from '@civ-clone/core-city/Rules/Transferred';
import VisibilityChanged from '@civ-clone/core-player-world/Rules/Player/VisibilityChanged';
import { SightingDependencies } from './sightings';
/**
 * The rules that keep a `Sighting` for every city a player has seen (`sightings`), with ids under `prefix`: a city
 *  founded, handed over or taken where a player has seen its tile, and a tile with a city on it discovered
 *  (`<prefix>:city/created/sighting`, `<prefix>:city/transferred/sighting`, `<prefix>:city/captured/sighting` and
 *  `<prefix>:player/visibility-changed/sighting`).
 */
export declare const sightingRules: (
  prefix: string,
  dependencies: SightingDependencies
) => (Captured | Created | Transferred | VisibilityChanged)[];
export default sightingRules;
