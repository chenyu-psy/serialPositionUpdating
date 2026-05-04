/**
 * @title Serial Position Updating Experiment 1c
 * @description In this experiment, participants are presented with a series of letters 
 * and are required to update their memory based on specific instructions. 
 * The experiment measures their ability to recall and update information in working memory.
 * @version 1.1.01
 *
 * @assets assets/
 */

//@ts-ignore import stylesheets (.scss or .css).
import "../styles/main.scss";

// jsPsych official plugin
import preload from "@jspsych/plugin-preload";

// Global variables
import { jsPsych } from "./jsp";
import { expInfo } from "./settings";
let { DESIGN } = expInfo;

// screens
import { welcome_screen } from "./instructions/welcome";
import { consent_screen, notice_screen } from "./instructions/consent";
import { browser_screen } from "./instructions/browserCheck";
import { fullMode_screen } from "./instructions/fullScreen";
import { createNewTrial } from "./trials/trialProcess";
import {
  instr_line,
  pra_instr_screen,
  exp_start_screen,
} from "./instructions/InstrStart";
import { create_break_screen } from "./instructions/InstrTrial";
import { survey_screen } from "./survey/survey";


/**
 * This function will be executed by jsPsych Builder and is expected to run the jsPsych experiment
 *
 * @type {import("jspsych-builder").RunFunction}
 */
export async function run({
  assetPaths,
  input = {},
  environment,
  title,
  version,
}: {
  assetPaths: {
    images?: string[];
    audio?: string[];
    video?: string[];
  };
  input?: any;
  environment?: any;
  title?: string;
  version?: string;
}) {
  // Initialize a timeline to hold the trials
  var timeline: any[] = [];

  // Preload assets
  const preload_screen = {
    type: preload,
    images: assetPaths.images,
    // audio: assetPaths.audio,
    // video: assetPaths.video,
  };

  // ********************** Practice ********************** //

  let practice_line: any[] = [];

  // practice instructions
  practice_line.push(pra_instr_screen);

  for (let iTrial = 0; iTrial < DESIGN.nPRACTICE; iTrial++) {
    let trialLine = createNewTrial("practice", 0, iTrial + 1);

    practice_line = practice_line.concat(trialLine);
  }


  // ********************** Experiment ********************** //

  // Create an array to store the experiment trials for the retro condition
  let experiment_line: any[] = [];

  experiment_line.push(exp_start_screen);

  for (let iBlock = 0; iBlock < DESIGN.nBLOCKS; iBlock++) {

    for (let iTrial = 0; iTrial < DESIGN.nTRIALS; iTrial++) {

      let trialLine = createNewTrial("experiment", iBlock + 1, iTrial + 1);
      
      experiment_line = experiment_line.concat(trialLine);
    }

    // Add a break screen between blocks, except after the last block
    if (iBlock < DESIGN.nBLOCKS - 1) {
      experiment_line.push(create_break_screen(iBlock + 1));
    }
  
  };

  // Push all the screen slides into timeline
  // When you want to test the experiment, you can easily comment out the screens you don't want
  timeline.push(preload_screen);
  timeline.push(welcome_screen);
  timeline.push(consent_screen);
  timeline.push(notice_screen);
  timeline.push(instr_line);
  timeline.push(browser_screen);
  timeline.push(fullMode_screen);
  timeline = timeline.concat(practice_line);
  timeline = timeline.concat(experiment_line);
  timeline.push(survey_screen);

  // ********************** Test ********************** //
  await jsPsych.run(timeline); // run the experiment
  // await jsPsych.simulate(timeline, "data-only"); // simulate the experiment and get the data only
  // await jsPsych.simulate(timeline, "visual"); // simulate the experiment visually

  // Return the jsPsych instance so jsPsych Builder can access the experiment results (remove this
  // if you handle results yourself, be it here or in `on_finish()`)
  // return jsPsych;
}
