import React, { useState } from "react";
import { Router } from "@reach/router";

import { EXERCISE_STATES } from "../../../constants/lab16";
import ExerciseStateContext from "./Lab16Context";

// lab imported dependencies;
import ExerciseIntro from "./pages/ExerciseIntro";
import Conclusion from "./pages/Conclusion";
import Game from "./pages/Game";
import ChatRoom from "./pages/ChatRoom";
import ChatRoom2 from "./pages/ChatRoom2";
import ScorePage from "./pages/ScorePage";
import TeammateDeepfake from "./pages/TeammateDeepfake";
import DeepfakeGenerator from "./pages/DeepfakeGenerator";
import GameRegistration from "./pages/GameRegistration";
import MeetTeammate from "./pages/MeetTeammate";
import DeepfakeGeneratorAbout from "./pages/DeepfakeGeneratorAbout";

/**
 * Main(): is the routing component for managing the lab exercise progression,
 * this will be responsible for iterating through the different stages of the lab
 * and acting as the container managing the state of the user.
 */
const Main = () => {
  const [exerciseState, setExerciseState] = useState(
    EXERCISE_STATES.EXERCISE_SELECTION_DEFAULT,
  );

  const [teammateId, setTeammateID] = useState(0);

  //store user-chosen team name
  const [teamName, setTeamName] = useState("");
  const [location, setLocation] = useState("");
  const [gameScore, setGameScore] = useState(0);

  return (
    <div className="bottomSpace tw-overflow-y-scroll tw-p-6">
      <ExerciseStateContext.Provider
        value={{
          exerciseState,
          setExerciseState,
          teammateId,
          setTeammateID,
          teamName,
          setTeamName,
          location,
          setLocation,
          gameScore,
          setGameScore,
        }}
      >
        <Router className="app">
          <ExerciseIntro default path="/" />
          <GameRegistration path="/GameRegistration" />
          <MeetTeammate path="/MeetTeammate" />
          <Game path="/Game" />
          <ScorePage path="/ScorePage" />
          <TeammateDeepfake path="/TeammateDeepfake" />
          <ChatRoom path="/ChatRoom" />
          <DeepfakeGeneratorAbout path="/DeepfakeGeneratorAbout" />
          <DeepfakeGenerator path="/DeepfakeGenerator" />
          <ChatRoom2 path="/ChatRoom2" />
          <Conclusion path="/Conclusion" />
        </Router>
      </ExerciseStateContext.Provider>
    </div>
  );
};
export default Main;
