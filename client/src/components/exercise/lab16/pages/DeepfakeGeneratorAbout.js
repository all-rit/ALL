import React from 'react';
import { navigate } from "@reach/router";
import { Button } from "reactstrap";

const DeepfakeGeneratorAbout = () => {
    const handleNavigation = () => {
        navigate("/Lab16/Exercise/DeepfakeGenerator");
    };

    return (
        <div>
            <h1>You are entering ALL's Deepfake Generator.</h1>
            <h2>Please read the following information:</h2>
            <p>
                In this generator, you will be able to create deepfake photos of ALL's creatures performing various actions.
                You will be able to select a creature and an action, and the generator will create a deepfake image of that creature performing the action you chose.
            </p>
            <p>
                Be careful with creating deepfakes, as they can be used for both good and bad purposes. 
                Many times, deepfakes are used to create fake news or to impersonate someone else, as I'm sure it happened to you or someone you know which led you to our generator.
                If you create a deepfake that is innapropriate or hurts someone or something in any way, there will be consequences. 
                This can include legal action such as lawsuits, fines, or even jail time. So, please do not take deepfakes lightly.
            </p>
            <p>
                By clicking the button below, you acknowledge that you have read and understood the information above, and that you will use the deepfake generator responsibly and ethically, 
                and will not create deepfakes that are inappropriate or harmful.
            </p>
            <Button onClick={handleNavigation}>Go to Deepfake Generator</Button>
        </div>
    );
}

export default DeepfakeGeneratorAbout;
