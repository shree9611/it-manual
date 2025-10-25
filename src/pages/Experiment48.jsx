import React from "react";
import { Link } from "react-router-dom";
import { FaRobot, FaLaptopCode } from "react-icons/fa";

const Experiment48 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 11.1 – Explore AI Tools
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you'll explore popular AI tools like ChatGPT, DeepSeek, Gemini, GitHub Copilot, Grok, Napkin AI, and Sora to understand their uses in coding, content creation, and idea generation.
        </p>

        {/* Steps */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 mb-2 flex items-center gap-2">
            <FaRobot /> Steps to Explore AI Tools
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-3">
            
            {/* ChatGPT */}
            <li>
              <b>ChatGPT:</b> Visit <a href="https://chat.openai.com" className="text-blue-600 underline">chat.openai.com</a>, sign in, and:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Ask questions (e.g., "What is Cloud Computing?")</li>
                <li>Create content: essays, stories, letters</li>
                <li>Request code help, debugging, and explanations</li>
                <li>Translate text, generate MCQs, and summarize topics</li>
              </ul>
            </li>

            {/* DeepSeek */}
            <li>
              <b>DeepSeek:</b> Visit <a href="https://chat.deepseek.com" className="text-blue-600 underline">DeepSeek</a>, sign in, and:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Ask coding questions and generate code</li>
                <li>Debug code snippets</li>
                <li>Convert code between languages</li>
                <li>Get explanations of functions</li>
                <li>Build small projects (e.g., login page in HTML/CSS)</li>
              </ul>
            </li>

            {/* Gemini */}
            <li>
              <b>Gemini:</b> Access <a href="https://gemini.google.com/" className="text-blue-600 underline">Google Gemini</a> to:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Ask questions and get AI-generated answers</li>
                <li>Summarize long articles</li>
                <li>Create content like poems, stories, or paragraphs</li>
                <li>Translate text or solve complex problems</li>
              </ul>
            </li>

            {/* GitHub Copilot */}
            <li>
              <b>GitHub Copilot:</b> Requires VS Code and GitHub account. Install the Copilot extension and:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Start coding; Copilot auto-suggests code</li>
                <li>Use comments as prompts to generate functions</li>
                <li>Test in multiple languages (Python, JS, Java, C)</li>
              </ul>
            </li>

            {/* Grok */}
            <li>
              <b>Grok:</b> Available for X Premium+ subscribers. Use it to:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Summarize trending topics</li>
                <li>Explain AI in simple terms</li>
                <li>Create social media posts</li>
              </ul>
            </li>

            {/* Napkin AI */}
            <li>
              <b>Napkin AI:</b> Visit <a href="https://napkin.one" className="text-blue-600 underline">Napkin AI</a> to:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Brainstorm ideas and projects</li>
                <li>Visualize connections between ideas</li>
                <li>Summarize and organize notes with AI assistance</li>
              </ul>
            </li>

            {/* Sora */}
            <li>
              <b>Sora:</b> Research-level text-to-video AI by OpenAI. You can:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Watch demo videos of AI-generated content</li>
                <li>Currently, the tool is not publicly available</li>
              </ul>
            </li>

          </ol>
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

export default Experiment48;
