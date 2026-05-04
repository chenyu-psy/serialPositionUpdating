import survey from "@jspsych/plugin-survey";
//@ts-ignore
import "@jspsych/plugin-survey/css/survey.css";

import { expInfo, varSystem } from "../settings";
import { SURVEY_INFO, BUTTON_INFO } from "../task-fun/text";



function gen_survey_content(lang: "cn" | "en") { 

  let elementList: any[] = [];
  
  let custom_style = {
    type: "html",
    name: "customStyles",
    html: `<style>
                .sd-root-modern {
                    max-width: 1200px !important;
                    margin: 0 auto !important;
                    width: 100% !important;
                    padding: 20px;
                }
            </style>`,
  };

  let description = {
    type: "html",
    name: "description",
    html: SURVEY_INFO.DESCRIPTION[lang]
  }

  let age_question = {
    type: "text",
    title: SURVEY_INFO.AGE_QUES[lang],
    name: "age",
    isRequired: true,
    inputType: "number",
    min: 18,
    max: 35,
  }

  let sex_question = {
    type: "radiogroup",
    title: SURVEY_INFO.SEX_QUES[lang],
    name: "sex",
    isRequired: true,
    choices: SURVEY_INFO.SEX_OPT[lang]
  }

  let aid_use = {
    type: "radiogroup",
    title: SURVEY_INFO.AID_USE_QUES[lang],
    name: "aid",
    isRequired: true,
    choices: SURVEY_INFO.AID_USE_OPT[lang]
  };

  let attention = {
    type: "radiogroup",
    title: SURVEY_INFO.ATTENTION_QUES[lang],
    name: "attention",
    isRequired: true,
    choices: SURVEY_INFO.ATTENTION_OPT[lang]
  };

  let comments = {
    type: "comment",
    title: SURVEY_INFO.COMMENT_QUES[lang],
    name: "comments",
    isRequired: false
  };

  elementList.push(custom_style);
  elementList.push(description);
  elementList.push(age_question);
  elementList.push(sex_question);
  elementList.push(aid_use);
  elementList.push(attention);
  elementList.push(comments);

  return elementList;
}


export const survey_screen = {
  type: survey,
  survey_json: {
    title: SURVEY_INFO.TITLE_INFO[expInfo.LANG],
    pages: {
      elements: gen_survey_content(expInfo.LANG)
    }
  },
  data: {
    screenID: "survey"
  },
  on_load: function () {
    varSystem.TRACK = false;
  },
};