// jsPsych official plugin
import htmlKeyboardResponse from "@jspsych/plugin-html-keyboard-response";
import Psychophysics from "@kurokida/jspsych-psychophysics";

// Basic Functions
import { random, generateArray } from "@coglabuzh/webpsy.js";

// Task functions
import { drawFrames } from "./elements";
import { randomWeightedChoice } from "../task-fun/randomWeight";
import { SCREEN_INFO } from "../task-fun/text";

// Global variables
import { jsPsych } from "../jsp";
import { expInfo, varSystem } from "../settings";
let { TIMING, DESIGN, ALPHABET } = expInfo;

// screens
import { trial_start_screen } from "../instructions/InstrTrial";

class createTrialBody {
  blockID: number;
  trialID: number;
  canW: number;
  canH: number;
  center: number[];
  font_size: number;
  box_width: number;
  radius: number;

  // design
  nUpdating: number;
  setsize: number;
  nPosUpd: number[];

  originalList: string[];
  updatingList: { position: number; item: string }[];
  correctList: string[];
  lastItemList: string[];

  constructor(blockID: number, trialID: number) {
    // trial information
    this.blockID = blockID;
    this.trialID = trialID;
    this.setsize = DESIGN.SETSIZE;

    // center of the canvas
    this.canW = varSystem.CANVAS_WIDTH;
    this.canH = varSystem.CANVAS_HEIGHT;
    this.center = [this.canW / 2, this.canH / 2];
    this.font_size = this.canH * 0.08;
    this.box_width = this.canW * 0.10;
    this.radius = this.canH * 0.25;

    // determine the updating steps
    this.nUpdating = randomWeightedChoice(
      DESIGN.nUPDATING,
      "step",
      "weight"
    ) as number;

    // select the original list of items for the current trial
    let trialLetters = random.sample(ALPHABET, this.setsize + this.nUpdating, false);
    this.originalList = trialLetters.splice(0, this.setsize);

    

    // determine the updating positions
    const posList = Array.from({ length: this.setsize }, (_, i) => i);
    const availPosList = Array.from({ length: 2 }, () => posList).flat();
    const updatingPosList: number[] = random.sample(availPosList, this.nUpdating, false);

    // construct the updating list
    this.updatingList = updatingPosList.map((pos, index) => {
      return { position: pos, item: trialLetters[index] };
    });

    // construct the response list and retrieval info
    this.correctList = [...this.originalList];
    this.lastItemList = [...this.originalList];
    this.nPosUpd = new Array(this.setsize).fill(0);
    for (let i = 0; i < this.nUpdating; i++) {
      let pos = updatingPosList[i];
      let newItem = trialLetters[i];
      let oldItem = this.correctList[pos];
      // update the last item list
      this.lastItemList[pos] = oldItem;
      // update the correct list
      this.correctList[pos] = newItem;
      // update the number of updates for the position
      this.nPosUpd[pos]++;
    }


  }

  // display the memory phase
  displayMemoryPhase() { }
  
  // Display the updating phase
  displayUpdatingPhase() {}

  // ask participants to recall the items
  displayRetrievalPhase() {}

  // display the feedback
  displayFeedbackPhase() {}
}

/**
 * Display the memory phase
 */
createTrialBody.prototype.displayMemoryPhase = function () {
  
  let screen_line: any[] = [];

  let startPos = random.randint(0, this.setsize - 1);
  let posList = Array.from({ length: this.setsize }, (_, i) => (i + startPos) % this.setsize);

  // cue the position that the first item will appear
  let cue_list: string[] = [];
  cue_list[posList[0]] = "";

  // draw the frames
  let cueFrameObjects = drawFrames(
    this.setsize, cue_list, 0, TIMING.CUE, true,
    this.center, this.box_width, this.font_size,this.radius);

  let cue_screen = {
    type: Psychophysics,
    canvas_width: this.canW,
    canvas_height: this.canH,
    background_color: "#FFFFFF",
    stimuli: cueFrameObjects,
    response_type: "key",
    choices: "NO_KEYS",
    trial_duration: TIMING.CUE,
    data: {
      screenID: "cue",
      blockID: this.blockID,
      trialID: this.trialID,
    }
  };

  // add the cue screen to the screen line
  screen_line.push(cue_screen);


  // present the items one by one --------------------------------------
  posList.forEach((pos, i) => {

    const presented_item = this.originalList[pos];
    let item_list = [];
    item_list[pos] = presented_item;

    // draw the frames
    let frameObjects = drawFrames(
      this.setsize, item_list, TIMING.ISI_ENC, TIMING.STIM_ENC, true,
      this.center, this.box_width, this.font_size,this.radius);

    // Present the items in the frames
    let memory_screen = {
      type: Psychophysics,
      canvas_width: this.canW,
      canvas_height: this.canH,
      background_color: "#FFFFFF",
      stimuli: frameObjects,
      response_type: "key",
      choices: "NO_KEYS",
      trial_duration: TIMING.STIM_ENC + TIMING.ISI_ENC,
      data: {
        screenID: "encoding",
        blockID: this.blockID,
        trialID: this.trialID,
        stepID: i + 1,
        nUpdating: this.nUpdating,
        position: pos,
        item: presented_item,
      }
    };

    // add the memory screen to the screen line
    screen_line.push(memory_screen);

  });

  return screen_line;
};

/**
 * Display the updating phase
 */
createTrialBody.prototype.displayUpdatingPhase = function () {
  
  let updating_line: any[] = [];

  this.updatingList.forEach((updateInfo, i) => {

    let item_list = [];
    item_list[updateInfo.position] = updateInfo.item;

    // draw the frames
    let frameObjects = drawFrames(
      this.setsize, item_list, TIMING.ISI_UPD, TIMING.STIM_UPD, true,
      this.center, this.box_width, this.font_size,this.radius);

    // Present the items in the frames
    let updating_screen = {
      type: Psychophysics,
      canvas_width: this.canW,
      canvas_height: this.canH,
      background_color: "#FFFFFF",
      stimuli: frameObjects,
      response_type: "key",
      choices: "NO_KEYS",
      trial_duration: TIMING.STIM_UPD + TIMING.ISI_UPD,
      data: {
        screenID: "updating",
        blockID: this.blockID,
        trialID: this.trialID,
        stepID: i + 1,
        position: updateInfo.position,
        nUpdating: this.nUpdating,
        item: updateInfo.item,
      }
    };

    // add the updating screen to the updating line
    updating_line.push(updating_screen);

  });

  return updating_line;
}


/**
 * Ask participants to recall the object corresponding to the items
 */
createTrialBody.prototype.displayRetrievalPhase = function () {

  const retrieval_line: any[] = [];

  // shuffle the position list
  let posList = Array.from({ length: this.setsize }, (_, i) => i);
  random.shuffle(posList);

  posList.forEach((pos, i) => { 

    let item_list: string[] = [];
    item_list[pos] = "?";

    // draw the frames
    let frameObjects = drawFrames(
      this.setsize, item_list, 0, TIMING.RETRIEVAL, false,
      this.center, this.box_width, this.font_size,this.radius);
    
    // draw the prompt text
    var prompt_text = {
      obj_type: 'text', // means a text
      content: SCREEN_INFO.recallPrompt[expInfo.LANG],
      font: `${this.font_size * 0.6}px Arial`,
      fill_color: "#000000",
      startX: this.center[0],
      startY: this.canH * 0.1,
    }
    
    const test_screen = {
      type: Psychophysics,
      canvas_width: this.canW,
      canvas_height: this.canH,
      background_color: "#FFFFFF",
      stimuli: [...frameObjects, prompt_text],
      response_type: "key",
      trial_duration: TIMING.RETRIEVAL,
      choices: ['Enter'],
      key_down_func: function (event: any) {
        let key = event.key;
        let allowed_keys = generateArray.alphabet(false).concat(generateArray.alphabet(true));
        if (allowed_keys.includes(key)) {
          jsPsych.getCurrentTrial().stim_array[pos + 1].content = `${key.toUpperCase()}`;
          jsPsych.getCurrentTrial().data.response = key.toUpperCase();
        } else if (key == "Backspace") {
          jsPsych.getCurrentTrial().stim_array[pos + 1].content = `?`;
          jsPsych.getCurrentTrial().data.response = '#';
        } else if (key == "Enter") {
          if (!jsPsych.getCurrentTrial().data.response) {
            jsPsych.getCurrentTrial().data.response = "#";
          };
        }
      },
      data: {
        screenID: "retrieval",
        blockID: this.blockID,
        trialID: this.trialID,
        nUpdating: this.nUpdating,
        stepID: i + 1,
        position: pos,
        nPosUpd: this.nPosUpd[pos],
        original_item: this.originalList[pos],
        last_item: this.lastItemList[pos],
        correct_item: this.correctList[pos],
      },
      on_finish: function (data: any) {
        if (data.response) data.response = data.response.replace("enter", "#");
        data.acc = data.response === data.correct_item;
      }
    };

    retrieval_line.push(test_screen);
  });

  return retrieval_line;
};

createTrialBody.prototype.displayFeedbackPhase = function () {

  // feedback screen
  let feedback_line: any[] = [];

  // number of test trials
  let nTest = DESIGN.SETSIZE;

  let memory_feedback_screen = {
    type: htmlKeyboardResponse,
    trial_duration: TIMING.DEBRIEF,
    stimulus: function () {

      // calculate the accuracy of memory task
      let memory_accuracy = jsPsych.data
        .get()
        .filter({ screenID: "retrieval" })
        .last(nTest)
        .filter({ acc: true })
        .count();

      return `<div class='fb-text'>You correctly recalled ${memory_accuracy} out of ${nTest} objects.</div>`;
    },
    choices: "NO_KEYS",
    data: {
      screenID: "feedback",
      blockID: this.blockID,
      trialID: this.trialID,
    },
    on_finish: function (data: any) {
      let accuracy = jsPsych.data
        .get()
        .filter({ screenID: "retrieval" })
        .last(nTest)
        .filter({ acc: true })
        .count();

      data.response = accuracy / nTest;
    },
  };

  // add the feedback screen to the feedback line
  feedback_line.push(memory_feedback_screen);

  return feedback_line;
}

  
export function createNewTrial(
  condition: string,
  blockID: number,
  trialID: number
) {
  let trialBody = new createTrialBody(
    blockID,
    trialID
  );

  let trialLine: any[] = [];

  // start screen
  trialLine.push(trial_start_screen);
  // memory screen
  let memoryScreen = trialBody.displayMemoryPhase();
  trialLine = trialLine.concat(memoryScreen);
  // updating screen
  let updatingScreen = trialBody.displayUpdatingPhase();
  trialLine = trialLine.concat(updatingScreen);
  // retrieval screen
  let retrieval_line = trialBody.displayRetrievalPhase();
  trialLine = trialLine.concat(retrieval_line);
  // debriefing screen
  let debriefingScreen = trialBody.displayFeedbackPhase();
  trialLine = trialLine.concat(debriefingScreen);

  return trialLine;
}
