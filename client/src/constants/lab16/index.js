const LAB_ID = 16;
const EXERCISE_PATH = "/Lab16/Exercise";

const EXERCISE_SELECTION_DEFAULT = "default selection";

const EXERCISE_STATES = {
  EXERCISE_SELECTION_DEFAULT,
};

const TEAMMATE_INFO = {
  0: "female_poc_teammate",
  1: "male_poc_teammate",
  2: "male_white_teammate",
  3: "female_white_teammate",
};

{
  /* items arrays */
}
const ADJECTIVES = [
  { id: "adj-1", name: "Brave" },
  { id: "adj-2", name: "Clever" },
  { id: "adj-3", name: "Superior" },
  { id: "adj-4", name: "Goated" },
  { id: "adj-5", name: "Maximum" },
  { id: "adj-6", name: "Epic" },
  { id: "adj-7", name: "Legendary" },
  { id: "adj-8", name: "Cute" },
  { id: "adj-9", name: "Awesome" },
  { id: "adj-10", name: "Lucky" },
];

const NOUNS = [
  { id: "noun-1", name: "Sigmas" },
  { id: "noun-2", name: "Narwhals" },
  { id: "noun-3", name: "Slop" },
  { id: "noun-4", name: "Aura" },
  { id: "noun-5", name: "Rizz" },
  { id: "noun-6", name: "Ragebait" },
  { id: "noun-7", name: "Detectives" },
  { id: "noun-8", name: "Tigers" },
  { id: "noun-9", name: "Eagles" },
  { id: "noun-10", name: "Leemurs" },
];

const LOCATIONS = [
  "Boston, MA",
  "New York City, NY",
  "San Francisco,CA",
  "Buffalo, NY",
];

import teammateImage0 from "../../assets/images/lab16/teammateImages/teammate0.png"
import teammateImage1 from "../../assets/images/lab16/teammateImages/teammate1.png"
import teammateImage2 from "../../assets/images/lab16/teammateImages/teammate2.png"
import teammateImage3 from "../../assets/images/lab16/teammateImages/teammate3.png"


//placedholder images for now
const MEET_TEAMMATATE_PATHS = {
  0: teammateImage0,
  1: teammateImage1,
  2: teammateImage2,
  3: teammateImage3,
};

import morocco from "../../assets/images/lab16/guess_the_flag_imgs/morocco.png"
import brazil from "../../assets/images/lab16/guess_the_flag_imgs/brazil.png"
import uk from "../../assets/images/lab16/guess_the_flag_imgs/united_kingdom.png"
import canada from "../../assets/images/lab16/guess_the_flag_imgs/canada.png"
import china from "../../assets/images/lab16/guess_the_flag_imgs/china.png"
import dominican_republic from "../../assets/images/lab16/guess_the_flag_imgs/dr.png"
import egypt from "../../assets/images/lab16/guess_the_flag_imgs/egypt.png"
import france from "../../assets/images/lab16/guess_the_flag_imgs/france.jpg"
import germany from "../../assets/images/lab16/guess_the_flag_imgs/germany.png"
import jamaica from "../../assets/images/lab16/guess_the_flag_imgs/jamaica.png"
import japan from "../../assets/images/lab16/guess_the_flag_imgs/japan.png"
import mexico from "../../assets/images/lab16/guess_the_flag_imgs/mexico.png"
import nigeria from "../../assets/images/lab16/guess_the_flag_imgs/nigeria.png"
import peru from "../../assets/images/lab16/guess_the_flag_imgs/peru.png"
import philippines from "../../assets/images/lab16/guess_the_flag_imgs/philippines.png"
import portugal from "../../assets/images/lab16/guess_the_flag_imgs/portugal.png"
import south_africa from "../../assets/images/lab16/guess_the_flag_imgs/south_africa.png"
import india from "../../assets/images/lab16/guess_the_flag_imgs/india.png"
import usa from "../../assets/images/lab16/guess_the_flag_imgs/usa.jpg"
import spain from "../../assets/images/lab16/guess_the_flag_imgs/spain.png"

// create array of questions with labeled country flag images and answers for GuessTheFlag.js
const FLAG_QUESTIONS = [
  {
    flag: morocco,
    options: ["Vietnam", "Morocco", "Albania"],
    answer: "Morocco",
    fact: "This country is known for having the oldest active university in the world: University of al-Qarawiyyin, founded in 859 AD.",
  },
  {
    flag: brazil,
    options: ["Jamaica", "Rwanda", "Brazil"],
    answer: "Brazil",
    fact: "The Blue Sky Studio movie Rio, centered around two Blue Macaws, takes place in this country.",
  },
  {
    flag: uk,
    options: ["Australia", "The United Kingdom", "New Zealand"],
    answer: "The United Kingdom",
    fact: "This country is made up of four distinct parts that are also referred to as countries, such as Scotland and England.",
  },
  {
    flag: canada,
    options: ["Canada", "Malta", "Peru"],
    answer: "Canada",
    fact: "This country is known for ice hockey and maple syrup.",
  },
  {
    flag: china,
    options: ["Taiwan", "Vietnam", "China"],
    answer: "China",
    fact: "This country is home to one of the famous New Seven Wonders of the World, known as the Great Wall.",
  },
  {
    flag: dominican_republic,
    options: ["The Dominican Republic", "Haiti", "Panama"],
    answer: "The Dominican Republic",
    fact: "This country is the birthplace of dances like bachata and merengue.",
  },
  {
    flag: egypt,
    options: ["Yemen", "Egypt", "Iraq"],
    answer: "Egypt",
    fact: "This country is known for its ancient history.",
  },
  {
    flag: france,
    options: ["Romania", "Chad", "France"],
    answer: "France",
    fact: "The eiffel tower is located in this country.",
  },
  {
    flag: germany,
    options: ["Belgium", "Zimbabwe", "Germany"],
    answer: "Germany",
    fact: "This country is the birthplace of Oktoberfest.",
  },
  {
    flag: jamaica,
    options: ["Jamaica", "Dominica", "Guyana"],
    answer: "Jamaica",
    fact: "This country is the origin of reggae music and world-record sprinters like Usain Bolt",
  },
  {
    flag: japan,
    options: ["South Korea", "Japan", "Bangladesh"],
    answer: "Japan",
    fact: "Anime originated from this country.",
  },
  {
    flag: mexico,
    options: ["Italy", "Hungary", "Mexico"],
    answer: "Mexico",
    fact: "The Disney movie, Coco, cenetered around Dia de los Muertos, takes place in a fictional city of this country.",
  },
  {
    flag: nigeria,
    options: ["Ivory Coast", "Nigeria", "Ireland"],
    answer: "Nigeria",
    fact: "This country is the origin of Afrobeats and international stars like WizKid and more.",
  },
  {
    flag: peru,
    options: ["Peru", "Austria", "Latvia"],
    answer: "Peru",
    fact: "Machu Picchu, one of the famous New Seven Wonders of the World, is located in this country.",
  },
  {
    flag: philippines,
    options: ["The Czech Republic", "Cuba", "The Philippines"],
    answer: "The Philippines",
    fact: "This country has the longest christmas in the world, with festivities starting in September until January.",
  },
  {
    flag: portugal,
    options: ["Moldova", "Portugal", "Andorra"],
    answer: "Portugal",
    fact: "The famous soccer player, Cristiano Ronaldo, is from this country.",
  },
  {
    flag: south_africa,
    options: ["South Sudan", "South Africa", "Namibia"],
    answer: "South Africa",
    fact: "This country is known as the 'rainbow nation', for having 11 official languages, diverse cultures and more.",
  },
  {
    flag: india,
    options: ["Ivory Coast", "Tajikistan", "India"],
    answer: "India",
    fact: "This country has the highest population in the world.",
  },
  {
    flag: usa,
    options: ["Malaysia", "The United States of America", "Puerto Rico"],
    answer: "The United States of America",
    fact: "This country is home to the world's oldest and largest film industry: Hollywood.",
  },
  {
    flag: spain,
    options: ["Spain", "Montenegro", "North Macedonia"],
    answer: "Spain",
    fact: "This country is home to dominant global soccer clubs like Real Madrid and FC Barcelona",
  },
];

export {
  LAB_ID,
  EXERCISE_PATH,
  EXERCISE_STATES,
  TEAMMATE_INFO,
  ADJECTIVES,
  NOUNS,
  LOCATIONS,
  MEET_TEAMMATATE_PATHS,
  FLAG_QUESTIONS,
};
