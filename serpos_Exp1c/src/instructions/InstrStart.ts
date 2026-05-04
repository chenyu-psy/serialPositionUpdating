import htmlButtonResponse from "@jspsych/plugin-html-button-response";
import instructions from '@jspsych/plugin-instructions';
import { expInfo } from "../settings";
import { BUTTON_INFO } from "../task-fun/text";

// instruction screen at the beginning of the experiment

export const instr_line = {
  type: instructions,
  pages: function () {
    const instrPages = [];
    for (let i = 0; i < 3; i++) {
      instrPages.push(
        `<div class="main">
        <img src="assets/images/instruction/Instr${i+1}.jpeg" class="image"></img>
      </div>`
      );
    }
    return instrPages;
  },
  show_clickable_nav: true,
  button_label_previous: function () {
    return BUTTON_INFO.prevButton[expInfo.LANG];
  },
  button_label_next: function () {
    return BUTTON_INFO.nextButton[expInfo.LANG];
  },
  data: { screenID: "instruction" },
};






export const exp_start_screen = {
  type: htmlButtonResponse,
  stimulus: `<div class='main'>
        <h1 class='title'>Experiment</h1>
        <p class='fb-text'>Good job! Now we will start running the experiment. </p>
      </div>`,
  choices: ["Continue"],
};

export const pra_instr_screen = {
  type: htmlButtonResponse,
  stimulus: `<div class='main'>
        <h1 class='title'>Practice</h1>
        <p class='fb-text'>We will do some practice to get familiar with the experiment</p>
      </div>`,
  choices: ["Continue"],
};