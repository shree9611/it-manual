import React from "react";
import { Link } from "react-router-dom";
import { FaTrafficLight } from "react-icons/fa";
import trafficImg from "../assets/traffic-signal.png"; // Put your image here

const Experiment47 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        {/* Title */}
        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 10.2 – Traffic Signal Controller using TinkerCAD
        </h1>

        {/* Intro */}
        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you will design and simulate a <b>traffic signal system</b> 
          using three LEDs (Red, Yellow, and Green) connected to an <b>Arduino Uno</b> board 
          in <b>TinkerCAD Circuits</b>. The LEDs will operate like a real traffic light using 
          a simple Arduino program.
        </p>

        {/* Steps */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 mb-2 flex items-center gap-2">
            <FaTrafficLight /> Steps to Create Traffic Signal in TinkerCAD
          </h2>

          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Open <b>TinkerCAD</b> and sign in to your account.</li>
            <li>Click on <b>“Circuits”</b> → <b>“Create New Circuit”</b>.</li>
            <li>From the components panel, drag and drop:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>1 × Arduino Uno R3</li>
                <li>3 × LEDs (Red, Yellow, Green)</li>
                <li>3 × 220Ω resistors</li>
                <li>Connecting wires</li>
              </ul>
            </li>
            <li>Connect the components as follows:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Red LED → Pin 2 (through resistor) → GND</li>
                <li>Yellow LED → Pin 3 (through resistor) → GND</li>
                <li>Green LED → Pin 4 (through resistor) → GND</li>
              </ul>
            </li>
            <li>Click <b>“Code”</b> → select <b>“Text”</b> mode.</li>
            <li>Enter the following Arduino program:</li>
          </ol>
        </div>

        {/* Arduino Code */}
        <div className="bg-gray-900 text-gray-100 p-4 rounded-lg shadow-md mb-6">
          <pre className="overflow-x-auto text-sm">
{`// Traffic Signal Controller using Arduino
int red = 2;
int yellow = 3;
int green = 4;

void setup() {
  pinMode(red, OUTPUT);
  pinMode(yellow, OUTPUT);
  pinMode(green, OUTPUT);
}

void loop() {
  digitalWrite(green, HIGH);  // Green ON
  delay(5000);                // Wait 5 seconds
  digitalWrite(green, LOW);   // Green OFF

  digitalWrite(yellow, HIGH); // Yellow ON
  delay(2000);                // Wait 2 seconds
  digitalWrite(yellow, LOW);  // Yellow OFF

  digitalWrite(red, HIGH);    // Red ON
  delay(5000);                // Wait 5 seconds
  digitalWrite(red, LOW);     // Red OFF
}`}
          </pre>
        </div>

        {/* Simulation Steps */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 mb-2">
            Upload and Simulate in TinkerCAD
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Connect Arduino Uno to your system virtually in TinkerCAD.</li>
            <li>Click <b>“Start Simulation”</b> to run the traffic signal program.</li>
            <li>Observe the LEDs glowing in the following order:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Green ON for 5 seconds</li>
                <li>Yellow ON for 2 seconds</li>
                <li>Red ON for 5 seconds</li>
                <li>Cycle repeats continuously</li>
              </ul>
            </li>
            <li>Click <b>“Stop Simulation”</b> to end the process.</li>
          </ul>
        </div>

        {/* Example Image */}
        <div className="mb-8 text-center">
          <img
            src={trafficImg}
            alt="TinkerCAD Traffic Signal Simulation"
            className="mx-auto rounded-lg shadow-md w-full max-w-md"
          />
          <p className="text-gray-600 mt-2 italic">
            Example simulation of Traffic Signal using TinkerCAD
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

export default Experiment47;
