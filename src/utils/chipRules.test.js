import {
  isValidStartingChips,
  MAX_STARTING_CHIPS,
  MIN_STARTING_CHIPS,
  STARTING_CHIP_STEP,
} from "./chipRules.js";

let passed = 0;
let failed = 0;

function test(name, actual, expected) {
  const ok = actual === expected;
  if (ok) {
    passed++;
    console.log(`  PASS  ${name}`);
  } else {
    failed++;
    console.log(`  FAIL  ${name}  (expected ${expected}, got ${actual})`);
  }
}

console.log("isValidStartingChips()");
test("minimum is valid", isValidStartingChips(MIN_STARTING_CHIPS), true);
test("maximum is valid", isValidStartingChips(MAX_STARTING_CHIPS), true);
test("below minimum is invalid", isValidStartingChips(MIN_STARTING_CHIPS - 1), false);
test("above maximum is invalid", isValidStartingChips(MAX_STARTING_CHIPS + 1), false);
test("step mismatch is invalid", isValidStartingChips(MIN_STARTING_CHIPS + 1), false);
test("fraction is invalid", isValidStartingChips(MIN_STARTING_CHIPS + 0.5), false);
test("unsafe integer is invalid", isValidStartingChips(Number.MAX_SAFE_INTEGER + 1), false);

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
