import React from "react";
import ReactDOM from "react-dom/client";

const element = React.createElement("h2",{},"hello coder army")
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(element);
const App = (
    <>
    <h1>kaise aap log</h1>
    <ul>
        <li>hello</li>
        <li>
            alfafa
        </li>
        <li>sab thik?</li>
    </ul>
    </>
)
root.render(App);