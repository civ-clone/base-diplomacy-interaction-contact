import Interaction from '@civ-clone/core-diplomacy/Interaction';
import Player from '@civ-clone/core-player/Player';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import Turn from '@civ-clone/core-turn-based-game/Turn';

/**
 * `seer()` has learned of `seen()` without the two meeting: it has seen a city of theirs, say. It's one-way, as an
 *  `Embassy` is: `seen()` has learned nothing of `seer()`. Unlike a `Contact`, it isn't contact, so talks and
 *  treaties don't follow from it; it's kept so that who knows of whom outlives a save (civ-clone/web-renderer#955).
 *  `Interaction.players()` has no order, hence the two accessors.
 */
export class Sighting extends Interaction {
  private _seer: Player;
  private _seen: Player;

  constructor(seer: Player, seen: Player, ...args: (RuleRegistry | Turn)[]) {
    super(seer, seen, ...args);

    this._seer = seer;
    this._seen = seen;

    this.addKey('seer', 'seen');
  }

  seer(): Player {
    return this._seer;
  }

  seen(): Player {
    return this._seen;
  }
}

export default Sighting;
