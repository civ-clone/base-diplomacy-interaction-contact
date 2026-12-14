import InteractionRegistry from '@civ-clone/core-diplomacy/InteractionRegistry';
import Player from '@civ-clone/core-player/Player';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import Sighting from './Sighting';
import Turn from '@civ-clone/core-turn-based-game/Turn';

/**
 * `seer` learns of `seen`, and the `Sighting` is answered. There is only ever one each way, so one `seer` already has
 *  is answered instead of making another; `seen` learning of `seer` is another `Sighting`.
 */
export const makeSighting = (
  interactionRegistry: InteractionRegistry,
  seer: Player,
  seen: Player,
  ...args: (RuleRegistry | Turn)[]
): Sighting => {
  const existing = interactionRegistry
    .getByPlayers(seer, seen)
    .find(
      (interaction): interaction is Sighting =>
        interaction instanceof Sighting && interaction.seer() === seer
    );

  if (existing !== undefined) {
    return existing;
  }

  const sighting = new Sighting(seer, seen, ...args);

  interactionRegistry.register(sighting);

  return sighting;
};

export default makeSighting;
