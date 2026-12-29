export const MIN_STARTING_CHIPS = 50;
export const MAX_STARTING_CHIPS = 1_000_000_000;
export const STARTING_CHIP_STEP = 50;

export function isValidStartingChips(value) {
  return (
    Number.isSafeInteger(value) &&
    value >= MIN_STARTING_CHIPS &&
    value <= MAX_STARTING_CHIPS &&
    value % STARTING_CHIP_STEP === 0
  );
}
