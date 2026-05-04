// jsPsych official plugin
import htmlKeyboardResponse from "@jspsych/plugin-html-keyboard-response";
import htmlButtonResponse from "@jspsych/plugin-html-button-response";
import Psychophysics from "@kurokida/jspsych-psychophysics";

// Basic Functions
import { random } from "@coglabuzh/webpsy.js";

// Task functions
import {
  createButtonMatrix,
} from "../task-fun/responseMatrix";
import { returnWords } from "../task-fun/returnWords";
import { drawFrames } from "./elements";
import { randomWeightedChoice } from "../task-fun/randomWeight";

// Global variables
import { jsPsych } from "../jsp";
import { expInfo, varSystem } from "../settings";
let { TIMING, DESIGN, WORDS } = expInfo;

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
  button_width: number;

  // design
  nUpdating: number;
  setsize: number;
  nPosUpd: number[];
  nNPL: number = 3;

  originalList: string[];
  updatingList: { position: number; word: string }[];
  correctList: string[];
  lastWordList: string[];
  responseOptions: string[];
  usedWordsList: string[];

  constructor(blockID: number, trialID: number) {
    // trial information
    this.blockID = blockID;
    this.trialID = trialID;
    this.setsize = DESIGN.SETSIZE;

    // center of the canvas
    this.canW = varSystem.CANVAS_WIDTH;
    this.canH = varSystem.CANVAS_HEIGHT;
    this.center = [this.canW / 2, this.canH / 2];
    this.font_size = this.canH * 0.04;
    this.box_width = this.canW * 0.12;
    this.button_width = this.canW * 0.12;

    // shuffle the pool
    random.shuffle(WORDS.POOL);

    // select the original list of words for the current trial
    this.originalList = WORDS.POOL.splice(0, this.setsize);

    // determine the updating steps
    this.nUpdating = randomWeightedChoice(
      DESIGN.nUPDATING,
      "step",
      "weight"
    ) as number;

    // determine the updating positions
    const posList = Array.from({ length: this.setsize }, (_, i) => i);
    const availPosList = Array.from({ length: 2 }, () => posList).flat();
    const updatingPosList: number[] = random.sample(availPosList, this.nUpdating, false);

    // determine the new words for updating
    const newWordList = WORDS.POOL.splice(0, this.nUpdating);

    // construct the updating list
    this.updatingList = updatingPosList.map((pos, index) => {
      return { position: pos, word: newWordList[index] };
    });

    // construct the response list and retrieval info
    this.correctList = [...this.originalList];
    this.lastWordList = [...this.originalList];
    this.usedWordsList = [...this.originalList];
    this.nPosUpd = new Array(this.setsize).fill(0);
    for (let i = 0; i < this.nUpdating; i++) {
      let pos = updatingPosList[i];
      let newWord = newWordList[i];
      let oldWord = this.correctList[pos];
      // update the last word list
      this.lastWordList[pos] = oldWord;
      // update the correct list
      this.correctList[pos] = newWord;
      // add the new word to used words list
      this.usedWordsList.push(newWord);
      // update the number of updates for the position
      this.nPosUpd[pos]++;
    }

    // construct the response options
    this.responseOptions = [...this.lastWordList, ...this.correctList];
    // remove duplicates
    this.responseOptions = Array.from(new Set(this.responseOptions));
    // fill the response options with additional words if needed
    if (this.responseOptions.length < 15) {
      this.nNPL = 15 - this.responseOptions.length;
      const additionalWords = WORDS.POOL.splice(0, this.nNPL);
      this.responseOptions = this.responseOptions.concat(additionalWords);
      
      // add the additional words to used words list
      this.usedWordsList = this.usedWordsList.concat(additionalWords);
    }
    
    // shuffle the response options
    random.shuffle(this.responseOptions);

    // construct the used words list
    this.usedWordsList = [...this.originalList, ...newWordList, ...this.responseOptions];
    // remove duplicates
    this.usedWordsList = Array.from(new Set(this.usedWordsList));

    // Add the used words to memory
    expInfo.WORDS.MEMORY.push(this.usedWordsList);

    // return the words back to the pool after several trials
    returnWords();

    console.log("Available words in pool:", WORDS.POOL.length);

  }

  // display the memory phase
  displayMemoryPhase() { }
  
  // Display the updating phase
  displayUpdatingPhase() {}

  // ask participants to recall the words
  displayRetrievalPhase() {}

  // display the feedback
  displayFeedbackPhase() {}
}

/**
 * Display the memory phase
 */
createTrialBody.prototype.displayMemoryPhase = function () {
  
  let screen_line: any[] = [];

  let posList = Array.from({ length: this.setsize }, (_, i) => i);
  // random.shuffle(posList);

  posList.forEach((pos, i) => {

    const presented_word = this.originalList[pos];
    let word_list = [];
    word_list[pos] = presented_word;

    // draw the frames
    let frameObjects = drawFrames(
      this.setsize, word_list, TIMING.STIMULUS,
      [this.center[0], this.canH * 0.4], this.box_width, this.font_size);

    // Present the words in the frames
    let memory_screen = {
      type: Psychophysics,
      canvas_width: this.canW,
      canvas_height: this.canH,
      background_color: "#FFFFFF",
      stimuli: frameObjects,
      response_type: "key",
      choices: "NO_KEYS",
      trial_duration: TIMING.STIMULUS + TIMING.ISI,
      data: {
        screenID: "encoding",
        blockID: this.blockID,
        trialID: this.trialID,
        stepID: i + 1,
        nUpdating: this.nUpdating,
        position: pos,
        word: presented_word,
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

    const updating_word = updateInfo.word;
    let word_list = [];
    word_list[updateInfo.position] = updating_word;

    // draw the frames
    let frameObjects = drawFrames(
      this.setsize, word_list, TIMING.STIMULUS,
      [this.center[0], this.canH * 0.4], this.box_width, this.font_size);

    // Present the words in the frames
    let updating_screen = {
      type: Psychophysics,
      canvas_width: this.canW,
      canvas_height: this.canH,
      background_color: "#FFFFFF",
      stimuli: frameObjects,
      response_type: "key",
      choices: "NO_KEYS",
      trial_duration: TIMING.STIMULUS + TIMING.ISI,
      data: {
        screenID: "updating",
        blockID: this.blockID,
        trialID: this.trialID,
        stepID: i + 1,
        position: updateInfo.position,
        word: updating_word,
      }
    };

    // add the updating screen to the updating line
    updating_line.push(updating_screen);

  });

  return updating_line;
}


/**
 * Ask participants to recall the object corresponding to the words
 */
createTrialBody.prototype.displayRetrievalPhase = function () {

  const retrieval_line: any[] = [];

  let responseOptions = this.responseOptions;

  // shuffle the position list
  let posList = Array.from({ length: this.setsize }, (_, i) => i);
  random.shuffle(posList);

  // create the button html for the current trial
  const responseButtonHtml = createButtonMatrix(
    3, 5, // number of rows and columns
    this.canW * 0.5,
    this.canH * 0.2, // size of the whole matrix
    [this.canW * 0.5, this.canH * 0.75], // center position of the matrix
    this.font_size * 0.8,
    this.button_width, // button width
  );

  posList.forEach((pos, i) => { 

    let word_list: string[] = [];
    word_list[pos] = "?";

    // draw the frames
    let frameObjects = drawFrames(
      this.setsize, word_list, TIMING.RETRIEVAL,
      [this.center[0], this.canH * 0.4], this.canW * 0.1, this.font_size*2);
    
    const test_screen = {
      type: Psychophysics,
      canvas_width: this.canW,
      canvas_height: this.canH,
      background_color: "#FFFFFF",
      stimuli: frameObjects,
      response_type: "button",
      button_choices: this.responseOptions,
      button_html: responseButtonHtml,
      trial_duration: TIMING.RETRIEVAL,
      data: {
        screenID: "retrieval",
        blockID: this.blockID,
        trialID: this.trialID,
        nUpdating: this.nUpdating,
        stepID: i + 1,
        position: pos,
        nPosUpd: this.nPosUpd[pos],
        nNPL: this.nNPL,
        options: responseOptions.join(","),
        original_word: this.originalList[pos],
        last_word: this.lastWordList[pos],
        correct_word: this.correctList[pos],
      },
      on_finish: function (data: any) {
        data.response =
          data.response === null ? "null" : responseOptions[data.response];

        data.acc = data.response === data.correct_word ? true : false;
      },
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
