import { strict as assert } from "node:assert";
import { buildDeck, drawFromShoe } from "./deck.js";

const initialCard = { rank: "Ace", suit: "Spades" };
const singleCardShoe = [initialCard];
const singleDraw = drawFromShoe(singleCardShoe);

assert.equal(singleDraw.card, initialCard);
assert.deepEqual(singleDraw.deck, []);
assert.equal(singleCardShoe.length, 1, "drawing does not mutate the source shoe");

const emptyDraw = drawFromShoe([]);
assert.ok(emptyDraw.card, "an empty shoe starts a fresh deck");
assert.equal(emptyDraw.deck.length, buildDeck().length - 1);
assert.equal(
  new Set([emptyDraw.card, ...emptyDraw.deck].map(({ rank, suit }) => `${rank}-${suit}`)).size,
  buildDeck().length,
  "a refreshed shoe contains each card once"
);

console.log("drawFromShoe() edge cases passed");
