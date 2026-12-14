# base-diplomacy-interaction-contact

The `Contact` interaction: two players have met. And the `Sighting` interaction: one player has learned of another
without their meeting.

- `new Contact(unit, otherUnit)`: made from the units that met, each standing for its player.
- `new Contact(player, other, ruleRegistry?, turn?)`: made from the players, when no units are involved.
- `makeContact(interactionRegistry, player, other, ...registryOrTurn)`: registers the pair's `Contact` unless they
  have one already, and answers it. There is only ever one per pair (civ-clone/web-renderer#377). Meetings, embassies
  and wonders that make contact call it.
- `new Sighting(seer, seen, ruleRegistry?, turn?)`: `seer` has learned of `seen` without the two meeting, by seeing a
  city of theirs, say. One-way, as an `Embassy` is, and not contact: talks and treaties don't follow from it. It's kept
  so that who knows of whom outlives a save (civ-clone/web-renderer#955).
- `makeSighting(interactionRegistry, seer, seen, ...registryOrTurn)`: registers `seer`'s `Sighting` of `seen` unless it
  has one already, and answers it. There is only ever one each way.
