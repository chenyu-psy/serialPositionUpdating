//@ts-ignore
import jss from "jss-browserify";
import { calculateCellPosition } from "../task-fun/calculateCellPosition";

/**
 *
 * @param nRow The number of rows in the matrix
 * @param nCol The number of columns in the matrix
 * @param matrixW The width of the matrix
 * @param matrixH The height of the matrix
 * @param centerPx The center position of the matrix in pixels
 * @param fontSize The size of the font is determined by the ratio of the matrix height.
 * @param buttonWidth The width of each button in the matrix
 * @returns {Array}
 */
export function createButtonMatrix(
  nRow: number,
  nCol: number,
  matrixW: number,
  matrixH: number,
  centerPx: number[] = [screen.width / 2, screen.height / 2], // now pixels
  fontSize: number = 20,
  buttonWidth: number = 6
): string[] {
  const nTotal = nRow * nCol;
  let buttonCSS: string[] = [];

  for (let i = 0; i < nTotal; i++) {
    let buttonName = `.alter-button${i + 1}`;
    let className = `alter-button${i + 1}`;

    // use calculateCellPosition to get percentages
    const [xPct, yPct] = calculateCellPosition(
      i,
      nRow,
      nCol,
      [centerPx[0], centerPx[1]], // center in pixels
      matrixW,
      matrixH
    );

    jss.set(buttonName, {
      position: "absolute",
      top: `${yPct}px`,
      left: `${xPct}px`,
      width: `${buttonWidth}px`,
      "-webkit-transform": "translate(-50%,-50%)",
      "-moz-transform": "translate(-50%,-50%)",
      transform: "translate(-50%,-50%)",
      "font-size": `${fontSize}px`,
      "font-family": "Arial",
      "text-align": "center",
      padding: "0.3em 0.3em",
      "border-radius": "15px",
      "background-color": "#FFFFFF",
      border: "4px solid #1E1E1E",
      "justify-content": "center",
      "margin-bottom": "50px",
    });

    buttonCSS.push(`<button class=${className}>%choice%</button>`);
  }

  return buttonCSS;
}