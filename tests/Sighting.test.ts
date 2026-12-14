import InteractionRegistry from '@civ-clone/core-diplomacy/InteractionRegistry';
import Player from '@civ-clone/core-player/Player';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import Sighting from '../Sighting';
import Turn from '@civ-clone/core-turn-based-game/Turn';
import { expect } from 'chai';
import makeSighting from '../makeSighting';

describe('Sighting', (): void => {
  it('knows which player saw which, with a turn', (): void => {
    const ruleRegistry = new RuleRegistry(),
      turn = new Turn(),
      a = new Player(ruleRegistry),
      b = new Player(ruleRegistry);

    turn.increment();

    const sighting = new Sighting(b, a, ruleRegistry, turn);

    expect(sighting.seer()).equal(b);
    expect(sighting.seen()).equal(a);
    expect(sighting.isBetween(a, b)).true;
    expect(sighting.when()).equal(turn.value()).not.equal(0);
  });
});

describe('makeSighting', (): void => {
  it('registers one sighting each way', (): void => {
    const interactionRegistry = new InteractionRegistry(),
      ruleRegistry = new RuleRegistry(),
      a = new Player(ruleRegistry),
      b = new Player(ruleRegistry),
      first = makeSighting(interactionRegistry, a, b, ruleRegistry);

    expect(first).instanceof(Sighting);
    expect(makeSighting(interactionRegistry, a, b)).equal(first);
    expect(interactionRegistry.entries()).to.deep.equal([first]);

    const back = makeSighting(interactionRegistry, b, a, ruleRegistry);

    expect(back).not.equal(first);
    expect(back.seer()).equal(b);
    expect(back.seen()).equal(a);
    expect(interactionRegistry.entries()).length(2);
    expect(makeSighting(interactionRegistry, b, a)).equal(back);
    expect(interactionRegistry.entries()).length(2);
  });
});
