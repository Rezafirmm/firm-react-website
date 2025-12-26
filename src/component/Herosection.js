import { Button } from "./Button";
import React from "react";
import "./Herosection.css";
import '../App.css';
 function Herosection(){

    return (
        <div className='hero-container'>
            {/* <video src="videos\video-2.mp4" autoPlay loop muted /> */}
            <h1>welcome</h1>
            <p>what are you waiting?</p>
            <div className='hero-btns'>
                <Button
                className='btns'
                buttonstyle='btn--outline'
                buttonsize='btn--large'
                >
                    get started
                </Button>
                <Button
                className='btns'
                buttonstyle='btn--primary'
                buttonsize='btn--large'
                >
                    watch trailer
                    <i className="far fa-play-circle" />
                </Button>
            </div>
        </div>
    )
}

export default Herosection;