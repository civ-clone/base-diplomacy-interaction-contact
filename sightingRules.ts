import Captured from '@civ-clone/core-city/Rules/Captured';
import City from '@civ-clone/core-city/City';
import Created from '@civ-clone/core-city/Rules/Created';
import Effect from '@civ-clone/core-rule/Effect';
import Transferred from '@civ-clone/core-city/Rules/Transferred';
import VisibilityChanged from '@civ-clone/core-player-world/Rules/Player/VisibilityChanged';
import sightings, { SightingDependencies } from './sightings';

/**
 * The rules that keep a `Sighting` for every city a player has seen (`sightings`), with ids under `prefix`: a city
 *  founded, handed over or taken where a player has seen its tile, and a tile with a city on it discovered
 *  (`<prefix>:city/created/sighting`, `<prefix>:city/transferred/sighting`, `<prefix>:city/captured/sighting` and
 *  `<prefix>:player/visibility-changed/sighting`).
 */
export const sightingRules = (
  prefix: string,
  dependencies: SightingDependencies
): (Captured | Created | Transferred | VisibilityChanged)[] => {
  const { cityAppeared, tileDiscovered } = sightings(dependencies);

  return [
    new Created(
      `${prefix}:city/created/sighting`,
      new Effect((city: City): void => cityAppeared(city))
    ),
    new Transferred(
      `${prefix}:city/transferred/sighting`,
      new Effect((city: City): void => cityAppeared(city))
    ),
    new Captured(
      `${prefix}:city/captured/sighting`,
      new Effect((city: City): void => cityAppeared(city))
    ),
    new VisibilityChanged(
      `${prefix}:player/visibility-changed/sighting`,
      new Effect(tileDiscovered)
    ),
  ];
};

export default sightingRules;
