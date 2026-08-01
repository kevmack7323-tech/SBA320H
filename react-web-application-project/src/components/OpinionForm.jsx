import { useState, useEffect } from "react";

export default function OpinionForm() {
    const [ submitted, setSubmitted ] = useState(false);

    useEffect(() => {
        if(submitted) {
            const timer = setTimeout(() => {
                window.location.href = "https://github.com/kevmack7323-tech/SBA-320H--React"
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [ submitted ]);

    if(submitted) {
        return <p className="thanks-message">Thanks for your response!</p>;
    }

    return (
        <div className="opinion-section">
            <h3>Is climate change affectiong your region?</h3>
            <div className="buttons">
                <button onClick={() => setSubmitted(true)}>Yes</button>
                <button onClick={() => setSubmitted(true)}>No</button>
            </div>
        </div>
    );
}