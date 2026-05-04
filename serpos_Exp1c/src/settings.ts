
import { generateArray } from "@coglabuzh/webpsy.js";

export const expInfo = {
  // settings for the experiment
  TITLE: "Serpos Updating Exp1", // the title of the experiment
  RESEARCHER: "Chenyu Li", // researcher's name
  EMAIL: "chenyu.li@uzh.ch", // researcher's email
  DURATION: 60, // duration of the experiment in minutes
  LANG: "en" as "en" | "cn", // the language of the experiment

  // experiment design
  DESIGN: {
    nPRACTICE: 6, // number of practice trials
    nBLOCKS: 6, // number of blocks
    nTRIALS: 6, // number of trials per block
    nUPDATING: [
      { step: 0, weight: 0.25 },
      { step: 1, weight: 0.188 },
      { step: 2, weight: 0.141 },
      { step: 3, weight: 0.105 },
      { step: 4, weight: 0.079 },
      { step: 5, weight: 0.059 },
      { step: 6, weight: 0.044 },
      { step: 7, weight: 0.033 },
      { step: 8, weight: 0.025 },
      { step: 9, weight: 0.019 },
      { step: 10, weight: 0.014 },
      { step: 11, weight: 0.011 },
      { step: 12, weight: 0.008 },
    ], // conditions
    SETSIZE: 6, // set size
    RETURN_WORDS: 20, // number of the trials that the images will not be reused
  },

  ALPHABET: generateArray.alphabet(true), // the alphabet used for responses

  // settings for each trial
  TIMING: {
    CUE: 300, // presentation time of the cue in milliseconds
    STIM_ENC: 700, // presentation time of each stimulus in milliseconds
    STIM_UPD: 700, // presentation time of each stimulus during updating in milliseconds
    ISI_ENC: 0, // time for the inter-stimulus interval in milliseconds
    ISI_UPD: 300, // time for the inter-stimulus interval during updating in milliseconds
    START: 10 * 1000, // time for the countdown before a new trial starts
    BREAK: 30, // break duration in seconds
    RETRIEVAL: 15 * 1000, // time for retrieval
    DEBRIEF: 2000, // time for feedback
  },

  SIZE: {
    WINDOW_RATIO: 16 / 9,
  },

  // when using Prolific, you can set customized completion codes for different situations
  // e.g., when participants complete the experiment, or when they fail the attention check
  // you can set them here and use them in the end of the experiment (jsp.ts)
  CODES: {
    SUCCESS: "CMPVL50V", // the code for a successfully completion of the experiment
    OFFLINE: "CMPVL50V", // the code for the offline situation
    FAILED_ATTENTION: "C728TTO7", // the code for the failed experiment
    FAILED_OTHERS: "CH2W5PJI", // the code for other failed situations (e.g., failed to resize the window)
    // You can specify the codes for different situations here.
  },

  // Running environment variables
  RUN_JATOS: true, // a switch to run the experiment on JATOS
};

let maxWidth = Math.min(screen.availWidth, screen.availHeight * expInfo.SIZE.WINDOW_RATIO)

// Global variables for the system. Normally, you don't need to change them.
export const varSystem = {
  TRACK: false, // a switch to track participants' interactions with the browser
  nBLUR: 0, // use to count how many times participants left the browser
  MAX_BLUR: 3, // the maximum number of times participants can leave the browser
  FAILED_ATTENTION_CHECK: false,
  CANVAS_WIDTH: maxWidth * 0.95,
  CANVAS_HEIGHT: maxWidth * 0.95 / expInfo.SIZE.WINDOW_RATIO,
  PAGE_WIDTH: Math.min(maxWidth, 1300) * 0.95,
  STATUS: "success" // the status of the experiment
};

