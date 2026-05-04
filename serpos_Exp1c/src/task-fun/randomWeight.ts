// Define a generic interface for any object that includes a weight key.
// T extends Record<string, any> means it must be an object type.
interface WeightedOption extends Record<string, any> {
    // We don't define 'value' or 'weight' here to allow for dynamic keys,
    // but we enforce that the object is a record with string keys.
}

/**
 * Selects a random option from an array based on weighted probabilities.
 *
 * @template T The type of the objects in the options array.
 * @param {T[]} options - An array of objects to choose from.
 * @param {keyof T} valueKey - The key name for the return value (e.g., 'item', 'name').
 * @param {keyof T} weightKey - The key name for the weight (e.g., 'probability', 'rarity').
 * @returns {T[keyof T] | null} The value of the randomly selected option, or null if no valid options.
 */

export function randomWeightedChoice<T extends WeightedOption>(
    options: T[],
    valueKey: keyof T,
    weightKey: keyof T
): T[keyof T] | null {
    // 1. Calculate the total weight
    let totalWeight = 0;
    for (const option of options) {
        const weight = option[weightKey];

        // Type checking: Ensure the weight is a positive number
        if (typeof weight !== 'number' || weight <= 0) {
            console.warn(`Option skipped due to invalid weight at key: ${String(weightKey)}`);
            continue;
        }
        totalWeight += weight;
    }

    // Handle case where total weight is zero or options array is empty
    if (totalWeight === 0) {
        return null;
    }

    // 2. Generate a random number between 0 and totalWeight
    const randomNumber = Math.random() * totalWeight;

    // 3. Iterate through options and perform the selection
    let weightSum = 0;
    for (const option of options) {
        const weight = option[weightKey] as number; // Assert as number for calculation

        if (typeof weight !== 'number' || weight <= 0) {
            continue;
        }

        weightSum += weight;

        if (randomNumber < weightSum) {
            // Return the value using the provided valueKey
            return option[valueKey];
        }
    }

    // Fallback (should be extremely rare)
    return options.length > 0 ? options[options.length - 1][valueKey] : null;
}
