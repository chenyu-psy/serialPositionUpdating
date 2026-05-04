import { expInfo } from "../settings";

// Assuming expInfo.DESIGN.RETURN_WORDS holds the minimum age (in trials/words) for an item to remain in MEMORY
export function returnWords(): void {

  const memoryArray = expInfo.WORDS.MEMORY;
  const poolArray = expInfo.WORDS.POOL;
  const trialsToKeep = expInfo.DESIGN.RETURN_WORDS;

  // Calculate the number of words that are older than the 'trialsToKeep' threshold
  const wordsToReturnCount = memoryArray.length - trialsToKeep;

  if (wordsToReturnCount > 0) {
    // 1. Remove the oldest words (from index 0) and get them back
    const wordsToReturn = memoryArray.splice(0, wordsToReturnCount);

    // 2. Add the returned words back to the pool using the spread operator
    expInfo.WORDS.POOL = [...poolArray, ...wordsToReturn.flat()];
  }
}