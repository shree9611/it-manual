import React from "react";

const CareerRoadmap = () => {
  const roadmapData = [
    {
      stage: "Beginner",
      certifications: "AWS Cloud Practitioner, Azure Fundamentals",
      skills: "Basics of cloud platforms, models (IaaS, SaaS, PaaS)",
      roles: "Cloud Trainee, Junior Cloud Admin",
    },
    {
      stage: "Intermediate",
      certifications: "AWS Solutions Architect – Associate, Azure Admin",
      skills: "Cloud deployment, security, storage, computing basics",
      roles: "Cloud Engineer, DevOps Support",
    },
    {
      stage: "Advanced",
      certifications: "AWS SysOps Admin, Google Cloud Architect",
      skills: "Automation, monitoring, scaling, hybrid cloud",
      roles: "Cloud Architect, DevOps Engineer",
    },
    {
      stage: "Expert",
      certifications: "AWS Solutions Architect - Professional",
      skills: "Advanced design, fault tolerance, high availability",
      roles: "Senior Cloud Architect, Cloud Consultant",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg my-10">
      <h1 className="text-3xl font-bold text-indigo-700 mb-6 text-center">
        13.3 Career Roadmap with Certification Milestones
      </h1>

      <p className="mb-6 text-gray-700">
        Develop a roadmap for your career path by identifying stages, certifications, skills, and target job roles.
      </p>

      {/* Sample Roadmap Table */}
      <h2 className="text-2xl font-semibold mb-4 text-indigo-600">
        Sample Career Roadmap: Cloud Computing
      </h2>
      <table className="w-full text-left border-collapse border border-gray-300 mb-8">
        <thead className="bg-indigo-100">
          <tr>
            <th className="border border-gray-300 px-4 py-2">Career Stage</th>
            <th className="border border-gray-300 px-4 py-2">Certifications</th>
            <th className="border border-gray-300 px-4 py-2">Skills Gained</th>
            <th className="border border-gray-300 px-4 py-2">Job Roles</th>
          </tr>
        </thead>
        <tbody>
          {roadmapData.map((item, index) => (
            <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
              <td className="border border-gray-300 px-4 py-2 font-semibold">{item.stage}</td>
              <td className="border border-gray-300 px-4 py-2">{item.certifications}</td>
              <td className="border border-gray-300 px-4 py-2">{item.skills}</td>
              <td className="border border-gray-300 px-4 py-2">{item.roles}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Career Roadmap Worksheet */}
      <h2 className="text-2xl font-semibold mb-4 text-indigo-600">
        Career Roadmap Worksheet
      </h2>
      <div className="space-y-4">
        <div>
          <label className="font-semibold">Student Name:</label>
          <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 mt-1" />
        </div>
        <div>
          <label className="font-semibold">Course:</label>
          <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 mt-1" />
        </div>
        <div>
          <label className="font-semibold">Career Path Chosen:</label>
          <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 mt-1" />
        </div>

        {/* Roadmap Input Table */}
        <table className="w-full text-left border-collapse border border-gray-300 mb-4">
          <thead className="bg-indigo-100">
            <tr>
              <th className="border border-gray-300 px-4 py-2">Career Stage</th>
              <th className="border border-gray-300 px-4 py-2">Target Certifications</th>
              <th className="border border-gray-300 px-4 py-2">Skills You Aim to Learn</th>
              <th className="border border-gray-300 px-4 py-2">Job Roles You Want to Achieve</th>
            </tr>
          </thead>
          <tbody>
            {["Beginner", "Intermediate", "Advanced", "Expert"].map((stage, index) => (
              <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                <td className="border border-gray-300 px-4 py-2 font-semibold">{stage}</td>
                <td className="border border-gray-300 px-4 py-2"><input className="w-full border border-gray-300 rounded px-2 py-1" /></td>
                <td className="border border-gray-300 px-4 py-2"><input className="w-full border border-gray-300 rounded px-2 py-1" /></td>
                <td className="border border-gray-300 px-4 py-2"><input className="w-full border border-gray-300 rounded px-2 py-1" /></td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Reflection Questions */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Reflection Questions:</h3>
          <ol className="list-decimal list-inside space-y-1">
            <li>Why did you choose this career path?</li>
            <li>What challenges do you expect in reaching your expert level?</li>
            <li>Which certification are you planning to pursue first and why?</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default CareerRoadmap;
