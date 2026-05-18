import { useState } from "react";

function App() {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const sampleResume = `Shravani Reddy
Frontend Developer

Education
BTech 1st Year, NIAT College

Skills
HTML, CSS, JavaScript, React, Tailwind CSS, Python, Git, GitHub

Projects
ResumeForge AI - Built a React and Tailwind based resume analyzer that compares resumes with job descriptions and gives ATS score, missing skills, and recruiter feedback.

Experience
Built beginner-friendly frontend projects using React, JavaScript, and Tailwind CSS.`;

  const sampleJD = `Frontend Developer Internship

We are looking for a frontend intern with knowledge of HTML, CSS, JavaScript, React, Tailwind CSS, Git, GitHub, API integration, and basic database concepts. Candidate should have projects and good communication skills.`;

  function analyzeResume() {
    if (!resume.trim() || !jobDescription.trim()) {
      alert("Please paste both resume and job description.");
      return;
    }

    const requiredSkills = [
      "html",
      "css",
      "javascript",
      "react",
      "tailwind",
      "api",
      "python",
      "database",
      "git",
      "github",
      "communication",
      "projects",
    ];

    const resumeLower = resume.toLowerCase();
    const jdLower = jobDescription.toLowerCase();

    const skillsInJob = requiredSkills.filter((skill) =>
      jdLower.includes(skill)
    );

    const matchedSkills = skillsInJob.filter((skill) =>
      resumeLower.includes(skill)
    );

    const missingSkills = skillsInJob.filter(
      (skill) => !resumeLower.includes(skill)
    );

    const resumeSections = ["education", "skills", "projects", "experience"];
    const missingSections = resumeSections.filter(
      (section) => !resumeLower.includes(section)
    );

    const wordCount = resume.trim().split(/\s+/).length;

    const atsScore =
      skillsInJob.length === 0
        ? 0
        : Math.round((matchedSkills.length / skillsInJob.length) * 100);

    const sectionScore = Math.round(
      ((resumeSections.length - missingSections.length) /
        resumeSections.length) *
        100
    );

    const lengthScore = wordCount >= 120 && wordCount <= 650 ? 100 : 60;

    const finalScore = Math.round(
      atsScore * 0.6 + sectionScore * 0.25 + lengthScore * 0.15
    );

    setLoading(true);
    setResult(null);

    setTimeout(() => {
      setResult({
        atsScore,
        finalScore,
        sectionScore,
        wordCount,
        matchedSkills: matchedSkills.map((skill) => skill.toUpperCase()),
        missingSkills:
          missingSkills.length > 0
            ? missingSkills.map((skill) => skill.toUpperCase())
            : ["No major missing skills found"],
        missingSections:
          missingSections.length > 0
            ? missingSections.map((section) => section.toUpperCase())
            : ["All important sections found"],
        feedback:
          finalScore >= 80
            ? "Strong resume. Your resume is well aligned with the job description."
            : finalScore >= 55
            ? "Decent resume. Add missing keywords and stronger project impact."
            : "Weak match. Your resume needs more relevant skills, sections, and project details.",
        actionPlan:
          missingSkills.length > 0
            ? `Add these keywords naturally in your Skills or Projects section: ${missingSkills.join(
                ", "
              )}.`
            : "Your skills match well. Now improve your bullet points with numbers, impact, and project outcomes.",
      });

      setLoading(false);
    }, 1200);
  }

  function loadSampleData() {
    setResume(sampleResume);
    setJobDescription(sampleJD);
    setResult(null);
  }

  return (
    <div className="min-h-screen bg-black text-white px-6 py-8">
      <nav className="flex justify-between items-center mb-16">
        <h1 className="text-2xl font-bold">ResumeForge AI</h1>

        <button
          onClick={() =>
            document.getElementById("analyze-section").scrollIntoView({
              behavior: "smooth",
            })
          }
          className="bg-white text-black px-5 py-2 rounded-full font-semibold hover:bg-gray-200"
        >
          Start Analysis
        </button>
      </nav>

      <section className="max-w-5xl mx-auto text-center">
        <p className="text-purple-400 font-semibold mb-4">
          AI Resume Red-Team Platform
        </p>

        <h2 className="text-5xl font-bold leading-tight mb-6">
          Build a resume that survives ATS and impresses recruiters.
        </h2>

        <p className="text-gray-400 text-lg mb-10">
          ResumeForge AI analyzes your resume against a job description, finds
          missing skills, checks resume structure, and gives recruiter-style
          improvement advice.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h3 className="text-xl font-bold mb-2">ATS Score</h3>
            <p className="text-gray-400">
              See how well your resume matches the job description.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h3 className="text-xl font-bold mb-2">Missing Keywords</h3>
            <p className="text-gray-400">
              Find important skills missing from your resume.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h3 className="text-xl font-bold mb-2">Recruiter Feedback</h3>
            <p className="text-gray-400">
              Get clear advice to improve your resume quickly.
            </p>
          </div>
        </div>
      </section>

      <section id="analyze-section" className="max-w-6xl mx-auto mt-24">
        <h2 className="text-3xl font-bold text-center mb-3">
          Analyze Your Resume
        </h2>

        <p className="text-gray-400 text-center mb-10">
          Paste your resume and job description below.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <textarea
            className="w-full h-72 bg-gray-900 border border-gray-800 rounded-2xl p-5 text-white outline-none focus:border-purple-500"
            placeholder="Paste your resume here..."
            value={resume}
            onChange={(e) => setResume(e.target.value)}
          />

          <textarea
            className="w-full h-72 bg-gray-900 border border-gray-800 rounded-2xl p-5 text-white outline-none focus:border-purple-500"
            placeholder="Paste the job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
        </div>

        <div className="text-center mt-8 flex flex-wrap justify-center gap-4">
          <button
            onClick={analyzeResume}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 disabled:opacity-60 px-8 py-3 rounded-full font-bold"
          >
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>

          <button
            onClick={loadSampleData}
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full font-bold"
          >
            Load Sample
          </button>

          <button
            onClick={() => {
              setResume("");
              setJobDescription("");
              setResult(null);
              setLoading(false);
            }}
            className="bg-gray-800 hover:bg-gray-700 px-8 py-3 rounded-full font-bold"
          >
            Clear
          </button>
        </div>

        {loading && (
          <p className="text-center text-purple-300 mt-8">
            ResumeForge AI is scanning your resume...
          </p>
        )}

        {result && (
          <div className="mt-12 bg-gray-900 border border-gray-800 rounded-3xl p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Analysis Result</h3>

              <span
                className={`px-4 py-2 rounded-full text-sm font-bold ${
                  result.finalScore >= 80
                    ? "bg-green-500/20 text-green-300"
                    : result.finalScore >= 55
                    ? "bg-yellow-500/20 text-yellow-300"
                    : "bg-red-500/20 text-red-300"
                }`}
              >
                {result.finalScore >= 80
                  ? "Strong Match"
                  : result.finalScore >= 55
                  ? "Decent Match"
                  : "Weak Match"}
              </span>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-black rounded-2xl p-6 border border-gray-800">
                <p className="text-gray-400 mb-3">Final Resume Score</p>
                <h4 className="text-5xl font-bold text-purple-400 mb-5">
                  {result.finalScore}%
                </h4>
              </div>

              <div className="bg-black rounded-2xl p-6 border border-gray-800">
                <p className="text-gray-400 mb-3">ATS Keyword Match</p>
                <h4 className="text-5xl font-bold text-cyan-400 mb-5">
                  {result.atsScore}%
                </h4>
              </div>

              <div className="bg-black rounded-2xl p-6 border border-gray-800">
                <p className="text-gray-400 mb-3">Resume Word Count</p>
                <h4 className="text-5xl font-bold text-blue-400 mb-5">
                  {result.wordCount}
                </h4>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-black rounded-2xl p-6 border border-gray-800">
                <p className="text-gray-400 mb-3">Matched Skills</p>
                <div className="flex flex-wrap gap-2">
                  {result.matchedSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-black rounded-2xl p-6 border border-gray-800">
                <p className="text-gray-400 mb-3">Missing Skills</p>
                <div className="flex flex-wrap gap-2">
                  {result.missingSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-purple-600/20 text-purple-300 px-3 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-black rounded-2xl p-6 border border-gray-800">
                <p className="text-gray-400 mb-3">Missing Sections</p>
                <div className="flex flex-wrap gap-2">
                  {result.missingSections.map((section, index) => (
                    <span
                      key={index}
                      className="bg-red-500/20 text-red-300 px-3 py-1 rounded-full"
                    >
                      {section}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-black rounded-2xl p-6 border border-gray-800">
                <p className="text-gray-400 mb-3">Recruiter Feedback</p>
                <p>{result.feedback}</p>
              </div>
            </div>

            <div className="mt-6 bg-black rounded-2xl p-6 border border-gray-800">
              <p className="text-gray-400 mb-2">Action Plan</p>
              <p>{result.actionPlan}</p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default App;