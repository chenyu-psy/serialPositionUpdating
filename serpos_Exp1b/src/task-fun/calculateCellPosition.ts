type Point = [number, number];

/**
 * Calculate the position(s) of grid cell(s) in a centered grid.
 *
 * @param index    A single cell index or an array of indices (row-major, 0-based).
 * @param nRows    Number of rows (positive integer).
 * @param nCols    Number of columns (positive integer).
 * @param centerPx Grid center in absolute pixels [xPx, yPx].
 * @param gridW    Total grid width in pixels.
 * @param gridH    Total grid height in pixels.
 * @returns        [xPx, yPx] for a single index, or an array of [xPx, yPx] for multiple.
 */
export function calculateCellPosition<T extends number | number[]>(
  index: T,
  nRows: number,
  nCols: number,
  centerPx: Point,
  gridW: number,
  gridH: number
): T extends number[] ? Point[] : Point {
  // --- validate ---
  if (!Number.isInteger(nRows) || nRows <= 0)
    throw new Error("nRows must be a positive integer.");
  if (!Number.isInteger(nCols) || nCols <= 0)
    throw new Error("nCols must be a positive integer.");
  if (!(gridW > 0 && gridH > 0))
    throw new Error("gridW and gridH must be positive numbers (pixels).");

  const maxIndex = nRows * nCols - 1;
  const indices = (Array.isArray(index) ? index : [index]) as number[];

  for (const i of indices) {
    if (!Number.isInteger(i) || i < 0 || i > maxIndex) {
      throw new Error(`index must be an integer in [0, ${maxIndex}]`);
    }
  }

  // --- pixel spacing ---
  const intervalWpx = nCols === 1 ? 0 : gridW / (nCols - 1);
  const intervalHpx = nRows === 1 ? 0 : gridH / (nRows - 1);

  const [cxPx, cyPx] = centerPx;

  const computeOne = (i: number): Point => {
    const r = Math.floor(i / nCols);
    const c = i % nCols;

    const xPx = cxPx - ((nCols + 1) / 2 - (c + 1)) * intervalWpx;
    const yPx = cyPx - ((nRows + 1) / 2 - (r + 1)) * intervalHpx;

    return [xPx, yPx];
  };

  const result = indices.map(computeOne) as Point[];
  return (Array.isArray(index) ? result : result[0]) as any;
}
