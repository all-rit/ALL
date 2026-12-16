import React, {useState} from 'react';
import { navigate } from "@reach/router";
import { Button } from "reactstrap";

const DeepfakeGeneratorAbout = () => {
    const handleNavigation = () => {
        navigate("/Lab16/Exercise/DeepfakeGenerator");
    };
    const [isChecked, setIsChecked] = React.useState(false);

    return (
        <div className="tw-flex tw-flex-col tw-items-center tw-justify-center tw-h-full tw-p-4">
            <h1 className="tw-title tw-text-labBlue tw-mb-2"> You are entering ALL's Deepfake Generator.</h1>
            <h2 className="tw-subtitle tw-text-lg tw-mb-2">Please read the following information:</h2>
            <div className="tw-flex tw-flex-col tw-gap-4 tw-mt-4 tw-p-4 tw-border tw-rounded-lg tw-bg-labLightGray tw-text-left">
                <p>
                    In this generator, you will be able to create deepfake photos of ALL's creatures performing various actions.
                    You will be able to select a creature and an action, and the generator will create a deepfake image of that creature performing the action you chose.
                </p>
                <p>
                    Be careful with creating deepfakes, as they can be used for both good and bad purposes. 
                    Many times, deepfakes are used to create fake news or to impersonate someone else. So, please do not take deepfakes lightly.
                </p>
                <p>
                    By clicking the button below, you acknowledge that you have read and understood the information above, and that you will use the deepfake generator responsibly and ethically, 
                    and will not create deepfakes that are inappropriate or harmful.
                </p>
            </div>
            <div className="tw-flex tw-items-center tw-mt-4">
                <input type="checkbox" id="checkbox" onChange={() => setIsChecked((checked)=> !checked)} />
                <label htmlFor="checkbox" className="tw-ml-2">I have read and understood the information above.</label>
            </div>
            
            <Button className="tw-bg-labBlue tw-text-white tw-border-0 tw-hover:bg-labDarkBlue tw-mt-4" onClick={handleNavigation} disabled={!isChecked}>
                Go to Deepfake Generator
            </Button>           
        </div>
    );
}

export default DeepfakeGeneratorAbout;
