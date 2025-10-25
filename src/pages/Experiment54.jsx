import React from "react";

const Experiment54= () => {
  const data = [
    {
      field: "Networking",
      roles: "Network Engineer, Network Admin",
      certifications: "CompTIA Network+, Cisco CCNA",
      level: "Entry / Associate",
    },
    {
      field: "Cybersecurity",
      roles: "Security Analyst, Pen Tester",
      certifications: "CompTIA Security+, CEH, CISSP",
      level: "Associate / Professional",
    },
    {
      field: "Cloud Computing",
      roles: "Cloud Admin, DevOps Engineer",
      certifications: "AWS Cloud Practitioner, Microsoft Azure Fundamentals",
      level: "Entry",
    },
    {
      field: "Software Development",
      roles: "Front-end, Back-end, Full Stack Developer",
      certifications: "Oracle Java SE, Microsoft Azure Developer Associate",
      level: "Associate",
    },
    {
      field: "Data Science / AI",
      roles: "Data Analyst, AI Developer",
      certifications: "IBM Data Science Developer Certificate, Google TensorFlow Certification",
      level: "Entry / Associate",
    },
    {
      field: "IT Support / Help Desk",
      roles: "Technician",
      certifications: "Google IT Support Certificate, CompTIA A+",
      level: "Entry",
    },
    {
      field: "Project Management",
      roles: "Project Manager, Scrum Master",
      certifications: "CAPM, PMP, Scrum Master Certification",
      level: "Associate / Professional",
    },
    {
      field: "Web Development",
      roles: "Front-end / Full Stack Developer",
      certifications: "HTML, CSS, JavaScript, React Certification",
      level: "Entry / Associate",
    },
    {
      field: "DevOps",
      roles: "DevOps Engineer",
      certifications: "AWS DevOps Engineer, Docker, Kubernetes",
      level: "Associate / Professional",
    },
    {
      field: "UI/UX Design",
      roles: "UI Designer, UX Designer",
      certifications: "Adobe XD, Figma, Certified UX Designer",
      level: "Entry / Associate",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg my-10">
      <h1 className="text-3xl font-bold text-indigo-700 mb-6 text-center">
        13.2 Career Interests & Relevant Certifications
      </h1>
      <p className="mb-6 text-gray-700">
        Identify your career interests and match them with relevant industry-recognized certifications.
      </p>

      <table className="w-full border-collapse border border-gray-300 text-left">
        <thead className="bg-indigo-100">
          <tr>
            <th className="border border-gray-300 px-4 py-2">Career Field</th>
            <th className="border border-gray-300 px-4 py-2">Role Examples</th>
            <th className="border border-gray-300 px-4 py-2">Recommended Certifications</th>
            <th className="border border-gray-300 px-4 py-2">Level</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
              <td className="border border-gray-300 px-4 py-2 font-semibold">{item.field}</td>
              <td className="border border-gray-300 px-4 py-2">{item.roles}</td>
              <td className="border border-gray-300 px-4 py-2">{item.certifications}</td>
              <td className="border border-gray-300 px-4 py-2">{item.level}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Experiment54;
