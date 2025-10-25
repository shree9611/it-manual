import React from "react";
import { Link } from "react-router-dom";

const Experiment5 = () => {
  const components = [
    ["Motherboard", "Main circuit board connecting all components"],
    ["CPU (Processor)", "Brain of the computer; processes instructions"],
    ["RAM (Memory)", "Temporary memory used while the computer is running"],
    ["Hard Disk/SSD", "Stores all data and files permanently"],
    ["Power Supply Unit (SMPS)", "Converts electricity to suitable form for the computer"],
    ["Cooling Fan / Heat Sink", "Prevents overheating of CPU or other parts"],
    ["Optical Drive (if present)", "Reads/writes CDs or DVDs (in older PCs)"],
    ["Expansion Cards", "Add extra features like sound or network support"],
    ["Cabinet/Case", "Outer body that holds all the internal components"],
    ["SATA Cable", "Connects hard drives or SSDs to the motherboard for data transfer"],
    ["Power Cable (SMPS)", "Provides electrical power from the PSU to components like motherboard, hard drive, fan"],
    ["24-pin ATX Cable", "Main power cable that supplies electricity to the motherboard"],
    ["4/8-pin CPU Power Cable", "Supplies power specifically to the CPU socket on the motherboard"],
    ["IDE Cable", "Older type of cable used for connecting hard drives and optical drives"],
    ["Front Panel Cables", "Small wires that connect power button, reset button, and LED indicators to the motherboard"],
    ["SATA Power Cable", "Supplies power from PSU to SATA devices like hard drives or SSDs"],
    ["USB Cable (Internal)", "Connects USB ports on the cabinet front panel to the motherboard"],
    ["Fan Cable (3-pin/4-pin)", "Connects CPU or case fans to the motherboard or PSU"],
    ["HDMI Cable", "Carries high-definition audio and video signals from the computer to a monitor or TV"],
    ["VGA Cable", "Transfers video signals from the computer to a monitor (older display connection)"],
    ["Ethernet Cable (RJ-45)", "Connects the computer to a network or internet via LAN"],
    ["Audio Cable (3.5mm)", "Used for sound input/output-connects headphones, speakers or microphone"]
  ];

  return (
    <div className="bg-gray-100 min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">
        
        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 1.5 - Hardware Scavenger Hunt
        </h1>

        <p className="mb-6 text-gray-700 text-center leading-relaxed">
          Students identify components in disassembled PC images.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse shadow-lg rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-indigo-200 text-gray-800">
                <th className="border p-2">SL.NO.</th>
                <th className="border p-2">Component Name</th>
                <th className="border p-2">Function</th>
              </tr>
            </thead>
            <tbody>
              {components.map((item, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-indigo-50" : "bg-white"}>
                  <td className="border p-2 text-center">{index + 1}</td>
                  <td className="border p-2">{item[0]}</td>
                  <td className="border p-2">{item[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Optional Video or Image Placeholder */}
        <div className="my-6">
          <img
            src="https://via.placeholder.com/800x400"
            alt="Disassembled PC Example"
            className="w-full rounded-lg shadow-lg"
          />
        </div>

        <Link
          to="/"
          className="inline-block mt-4 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-300 shadow-md"
        >
          ⬅ Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Experiment5;
