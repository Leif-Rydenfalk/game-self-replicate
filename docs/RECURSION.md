# How the recursion works

Leif, 2026-09-20: "solve how the recursive stuff works". This is the answer the game
is built on. The code that carries each rule is named next to it.

## The problem

A game that goes arm, factory, planet can cheat in two ways. It can swap the screen
for a new mini-game at each stage, so nothing you built matters any more. Or it can
multiply every number by ten and call it a bigger scale. Both throw away the thing
the player made. The player built a machine that copies itself, and the next scale
has to be made out of those copies.

## Five rules

1. **One engine at every scale.** Bench, factory floor and region are the same grid,
   the same modules and the same tick (`sim.js: tickLevel`). Only names, map and costs
   change. What you learn with an arm on a bench still holds for a factory in a region.

2. **The mover at scale n+1 is a copy of all of scale n.** On the bench an arm costs
   5 scrap. One scale up, the thing that moves goods between tiles is a whole work cell,
   and it costs one Cell kit (`costOf`: `{kit: 1}`). The Replicator at scale n builds
   those kits. So the only way to grow at scale n+1 is to have scale n copy itself.

3. **A kit contains kits.** The Replicator's bill of materials at scale n+1 includes
   three kits from scale n (`LEVELS[n].bom.kit`). One Region kit holds 3 Factory kits,
   each holding 3 Cell kits. A planet node on land is 1 Region kit, so it is 9 copies
   of the first bench, plus everything built on top.

4. **Nothing below you ever stops.** `tick` runs every unlocked scale every step. The
   core tile of scale n+1 draws scale n live inside itself (`ui.js: drawCore` calls
   `drawLevel` one scale down), and that picture has its own core with the scale below
   in it. Zooming is one camera move through the core tile (`zoomCam`), never a cut.
   Click your core to dive in, fix a bottleneck on the bench, and the floor above gets
   its kits faster.

5. **Kits flow up, upgrades flow down.** Overclocking scale n is paid with the
   component made at scale n+1 (`overclock`). The big body retrofits its own cells.
   Region pays in Region kits, which is a real choice on the planet: spend a kit on a
   node now, or on speed for every node later.

## The planet

Every node on the globe is a full copy of you, so it produces Region kits at the rate
your own region measured over the last three minutes (`kitRate`, floor of one kit per
45 s). Kits go to a pool, the pool claims the free neighbour closest to the spot you
clicked, land costs 1 kit and ocean 3, and every node stays linked to the node that
made it. That tree of links is the supply network. Growth is exponential until the
frontier runs out of room. Measured in `test/sim.test.js`: 520 nodes fill in 8.6
minutes of game time with no help from the player, and faster when the scales below
are improved, because every copy inherits the improvement.

## Why arms hand to arms

With arms that only take from directly behind, a machine could not be fed from your
stock and emptied back into it, because both arms would need the same tile. Two
changes fixed that and are part of the design now: an arm takes from behind first and
then from either side, and an arm can hand to another arm. A chain of arms is a bucket
brigade that turns corners. On the bench that is the only transport. Conveyors arrive
one scale up, where every arm costs a kit and a belt is the cheap way to cover distance.

## What is measured and what is open

- Measured: scripted bench makes 2 kits in 37 s, 2.5 kits/min (`node test/sim.test.js`).
- Measured: input handlers place, rotate and remove through real pointer events
  (`index.html?demo=input` writes the result into the page title).
- Open: nobody has played all four scales start to finish by hand. Expect the kit
  costs at floor and region scale to need tuning after the first real playthrough.
- Open: a fifth scale (planets as tiles, launched seeds as the mover) follows from the
  same five rules. Today a finished planet restarts the game 1.5 times faster.
