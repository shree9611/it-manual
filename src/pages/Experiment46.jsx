import React from "react";
import { Link } from "react-router-dom";
import { FaLightbulb, FaUsb } from "react-icons/fa";

const Experiment46 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        {/* Title */}
        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 10.1 – Blink LED using TinkerCAD Circuits
        </h1>

        {/* Intro */}
        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you will design and simulate an LED blinking circuit using
          <b> TinkerCAD Circuits</b>. You’ll learn how to connect an LED to an Arduino Uno
          and program it using simple code to make it blink continuously.
        </p>

        {/* Steps Section */}
        <div className="mb-8 p-5 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-yellow-700 mb-2 flex items-center gap-2">
            <FaLightbulb /> Steps to Perform the Experiment
          </h2>

          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>
              Open <b>TinkerCAD</b> and log in using your account.
            </li>
            <li>
              Click on <b>“Circuits”</b> and then <b>“Create New Circuit”</b>.
            </li>
            <li>
              From the components panel, drag and drop the following items:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>1 x Arduino Uno board</li>
                <li>1 x LED</li>
                <li>1 x 220Ω resistor</li>
                <li>Connecting wires</li>
              </ul>
            </li>
            <li>
              Connect the <b>anode (+) leg</b> of the LED to <b>pin 13</b> of Arduino through
              the resistor and the <b>cathode (-) leg</b> to <b>GND</b>.
            </li>
            <li>
              Click on the <b>“Code”</b> button in the top-right corner and choose <b>“Text”</b> mode.
            </li>
            <li>Type the following Arduino program:</li>
          </ol>
        </div>

        {/* Code Section */}
        <div className="bg-gray-900 text-gray-100 p-4 rounded-lg shadow-md mb-6">
          <pre className="overflow-x-auto text-sm">
{`// LED Blink using TinkerCAD
void setup() {
  pinMode(13, OUTPUT); // Set pin 13 as output
}

void loop() {
  digitalWrite(13, HIGH); // Turn LED ON
  delay(1000);            // Wait for 1 second
  digitalWrite(13, LOW);  // Turn LED OFF
  delay(1000);            // Wait for 1 second
}`}
          </pre>
        </div>

        {/* Next Steps */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 mb-2 flex items-center gap-2">
            <FaUsb /> Upload & Simulate
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              After typing the code, click <b>“Start Simulation”</b> in TinkerCAD.
            </li>
            <li>
              Observe the LED connected to pin 13 blinking ON and OFF every second.
            </li>
            <li>
              Click <b>“Stop Simulation”</b> when done.
            </li>
            <li>
              You can change the delay time to make the LED blink faster or slower.
            </li>
          </ul>
        </div>

        {/* Image */}
        <div className="mb-8 text-center">
          <img
            src="https://via.placeholder.com/600x400?text=TinkerCAD+LED+Blink+Circuit"
            alt="TinkerCAD LED Blink Simulation"
            className="mx-auto rounded-lg shadow-md"
          />
          <p className="text-gray-600 mt-2 italic">
            Example setup showing LED Blink simulation in TinkerCAD
          </p>
        </div>

        {/* Back Button */}
        <div className="text-center mt-6">
          <Link
            to="/"
            className="inline-block px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-300 shadow-md"
          >
            ⬅ Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Experiment46;
