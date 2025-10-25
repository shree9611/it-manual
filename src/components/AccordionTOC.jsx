import React, { useState } from "react";
import { Link } from "react-router-dom";
import { chapters } from "../data/experiments";

const AccordionTOC = () => {
  const [openChapter, setOpenChapter] = useState(null); // store which chapter is open

  const toggleChapter = (chapterNumber) => {
    if (openChapter === chapterNumber) {
      setOpenChapter(null); // close if already open
    } else {
      setOpenChapter(chapterNumber); // open selected chapter
    }
  };

  return (
    <div className="max-w-3xl mx-auto my-8 p-4 bg-white shadow-lg rounded-lg">
      {chapters.map((ch) => (
        <div key={ch.chapter} className="mb-2">
          {/* Chapter Button */}
          <button
            onClick={() => toggleChapter(ch.chapter)}
            className="w-full text-left px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded hover:opacity-90 transition"
          >
            {ch.name}
          </button>

          {/* Experiments List */}
          {openChapter === ch.chapter && (
            <ul className="pl-6 mt-2">
              {ch.experiments.map((exp) => (
                <li key={exp.id} className="py-1">
                  <Link
                    to={`/experiment${exp.id}`} // Link to experiment page
                    className="text-blue-600 hover:underline"
                  >
                    {exp.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
};

export default AccordionTOC;
