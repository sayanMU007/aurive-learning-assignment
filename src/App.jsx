import React, { useState, useEffect } from 'react';

// Inline SVG Icons
const SearchIcon = ({ size = 20, ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
    </svg>
);

const SettingsIcon = ({ size = 20, ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.25.43a2 2 0 0 0 0 2l.08.15a2 2 0 0 1-.73 2.73l-.43.25a2 2 0 0 0-1 1.73v.44a2 2 0 0 0 2 2h.18a2 2 0 0 1 1.73 1l.25.43a2 2 0 0 0 .73 2.73l.15.08a2 2 0 0 0 2.73-.73l.43-.25a2 2 0 0 1 1-1.73v-.18a2 2 0 0 0 2-2v-.44a2 2 0 0 0-2-2h-.18a2 2 0 0 1-1.73-1l-.25-.43a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 0-2.73.73l-.43.25a2 2 0 0 1-1 1.73v-.18a2 2 0 0 0 2-2z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

const GridIcon = ({ size = 18, ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
    </svg>
);

const WrenchIcon = ({ size = 18, ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.77 3.77Z" />
    </svg>
);

const FileTextIcon = ({ size = 18, ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L15.5 2.5zm4.5 5.5h-3a2 2 0 0 1-2-2V4" />
        <path d="M10 12h5" />
        <path d="M10 16h5" />
        <path d="M10 20h5" />
    </svg>
);

const TrendingUpIcon = ({ size = 18, ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
    </svg>
);

const UsersIcon = ({ size = 18, ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M6 15a4 4 0 0 0-3-3.87" />
    </svg>
);

// Main App Component
const App = () => {
    // State to manage the active tab and user inputs
    const [activeTab, setActiveTab] = useState('dashboard');
    const [cvText, setCvText] = useState('');
    const [jdText, setJdText] = useState('');
    const [matchScore, setMatchScore] = useState(null);
    const [isScanning, setIsScanning] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedContent, setGeneratedContent] = useState('');
    const [skillsGapResult, setSkillsGapResult] = useState([]);
    const [interviewQuestions, setInterviewQuestions] = useState([]);

    // --- Simulated Functions ---

    // Function to handle ATS scan simulation
    const handleAtsScan = () => {
        setIsScanning(true);
        setMatchScore(null);

        const keywords = ['React', 'JavaScript', 'Tailwind', 'Python', 'AI', 'Machine Learning'];
        const jdKeywordCount = keywords.filter(k => jdText.toLowerCase().includes(k.toLowerCase())).length;
        const cvKeywordCount = keywords.filter(k => cvText.toLowerCase().includes(k.toLowerCase())).length;

        // Simple logic for a simulated match score
        const score = Math.floor((cvKeywordCount / jdKeywordCount) * 100);

        setTimeout(() => {
            setIsScanning(false);
            if (jdText.length > 0 && cvText.length > 0) {
                 setMatchScore(Math.min(100, score) + Math.floor(Math.random() * 10));
            } else {
                setMatchScore(null);
            }
        }, 1500);
    };

    // Function to handle document generation simulation
    const handleDocumentGeneration = (type) => {
        setIsGenerating(true);
        setGeneratedContent('');

        setTimeout(() => {
            setIsGenerating(false);
            if (type === 'cv') {
                setGeneratedContent(`
                    **Tailored CV for the Job Description**

                    **Summary**
                    Experienced software developer with a strong background in JavaScript and React, as highlighted in the job description. Possesses a proven ability to deliver high-quality code and collaborate effectively in a team environment.

                    **Skills**
                    - React.js, Next.js
                    - Node.js, Express
                    - Tailwind CSS
                    - Git, Agile Methodologies

                    **Experience**
                    - **Senior Developer, TechCo**
                      - Built and maintained scalable web applications using React and Node.js.
                      - Optimized application performance, reducing load times by 20%.
                `);
            } else if (type === 'cl') {
                setGeneratedContent(`
                    **Tailored Cover Letter**

                    Dear Hiring Manager,

                    I am writing to express my enthusiastic interest in the Software Engineer position at your company. With my expertise in full-stack development, particularly with React and Node.js, I am confident that I possess the skills and experience to make a significant contribution to your team.

                    In my previous role, I was responsible for [mention key achievement], which demonstrates my ability to [mention skill from JD]. I am excited by the opportunity to bring my passion for building innovative solutions to your company.

                    Sincerely,
                    [Your Name]
                `);
            }
        }, 2000);
    };

    // Function to simulate skills gap analysis
    const handleSkillsGapAnalysis = () => {
        setIsScanning(true);
        setSkillsGapResult([]);
        setTimeout(() => {
            setIsScanning(false);
            setSkillsGapResult(['Cloud Computing (AWS/Azure)', 'SQL Databases', 'Machine Learning Models']);
        }, 1500);
    };

    // Function to simulate interview question generation
    const handleInterviewPrep = () => {
        setIsGenerating(true);
        setInterviewQuestions([]);
        setTimeout(() => {
            setIsGenerating(false);
            setInterviewQuestions([
                "Tell me about a time you solved a complex problem using a data-driven approach.",
                "How do you stay up-to-date with the latest trends in artificial intelligence?",
                "Describe your experience with collaborative projects and working in an Agile environment."
            ]);
        }, 2000);
    };

    // Function to handle CV file upload
    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setCvText(event.target.result);
            };
            reader.readAsText(file);
        }
    };

    // Main UI Component Structure
    const renderContent = () => {
        switch (activeTab) {
            case 'ats':
                return (
                    <div className="p-4 space-y-4">
                        <h2 className="text-lg font-bold text-gray-100">ATS Match Scanner</h2>
                        <p className="text-sm text-gray-400">Upload your CV or paste it below to check your match score.</p>
                        <div className="flex items-center space-x-2">
                            <label className="bg-gray-700 text-white font-semibold py-2 px-4 rounded-full cursor-pointer transition-colors hover:bg-gray-600">
                                Upload CV File
                                <input type="file" onChange={handleFileUpload} className="hidden" accept=".txt,.pdf,.docx"/>
                            </label>
                            {cvText && (
                                <span className="text-sm text-green-400">File uploaded!</span>
                            )}
                        </div>
                        <textarea
                            className="w-full h-24 rounded-lg p-3 text-gray-200 bg-gray-700 border border-gray-600 resize-none transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Or paste your CV here..."
                            value={cvText}
                            onChange={(e) => setCvText(e.target.value)}
                        ></textarea>
                        <textarea
                            className="w-full h-24 rounded-lg p-3 text-gray-200 bg-gray-700 border border-gray-600 resize-none transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Paste the Job Description here..."
                            value={jdText}
                            onChange={(e) => setJdText(e.target.value)}
                        ></textarea>
                        <div className="flex justify-between items-center">
                            <button
                                onClick={handleAtsScan}
                                disabled={isScanning}
                                className="bg-green-600 text-white font-semibold py-2 px-6 rounded-full transition-colors hover:bg-green-700 disabled:bg-gray-500 disabled:cursor-not-allowed disabled:shadow-none shadow-lg hover:shadow-xl"
                            >
                                {isScanning ? 'Scanning...' : 'Scan Now'}
                            </button>
                            {matchScore !== null && (
                                <span className={`text-2xl font-extrabold ${matchScore > 75 ? 'text-green-400' : 'text-yellow-400'}`}>
                                    {matchScore}% Match
                                </span>
                            )}
                        </div>
                    </div>
                );
            case 'cv-cl':
                return (
                    <div className="p-4 space-y-4">
                        <h2 className="text-lg font-bold text-gray-100">Document Generator</h2>
                        <p className="text-sm text-gray-400">Paste the job description to generate a tailored CV or cover letter.</p>
                        <textarea
                            className="w-full h-24 rounded-lg p-3 text-gray-200 bg-gray-700 border border-gray-600 resize-none transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Paste the Job Description here..."
                            value={jdText}
                            onChange={(e) => setJdText(e.target.value)}
                        ></textarea>
                        <div className="flex space-x-3">
                            <button
                                onClick={() => handleDocumentGeneration('cv')}
                                disabled={isGenerating}
                                className="bg-blue-600 flex-1 text-white font-semibold py-2 rounded-full transition-colors hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                            >
                                {isGenerating ? 'Generating...' : 'Generate CV'}
                            </button>
                            <button
                                onClick={() => handleDocumentGeneration('cl')}
                                disabled={isGenerating}
                                className="bg-purple-600 flex-1 text-white font-semibold py-2 rounded-full transition-colors hover:bg-purple-700 disabled:bg-gray-500 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                            >
                                {isGenerating ? 'Generating...' : 'Generate CL'}
                            </button>
                        </div>
                        {generatedContent && (
                            <div className="mt-4 p-4 bg-gray-800 rounded-lg border border-gray-700">
                                <p className="text-sm text-gray-300 whitespace-pre-wrap">{generatedContent}</p>
                            </div>
                        )}
                    </div>
                );
            case 'skills-gap':
                return (
                    <div className="p-4 space-y-4">
                        <h2 className="text-lg font-bold text-gray-100">Skills Gap Analysis</h2>
                        <p className="text-sm text-gray-400">Compare your CV to a job description to identify missing skills and get learning recommendations.</p>
                        <textarea
                            className="w-full h-24 rounded-lg p-3 text-gray-200 bg-gray-700 border border-gray-600 resize-none transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Paste the Job Description here..."
                            value={jdText}
                            onChange={(e) => setJdText(e.target.value)}
                        ></textarea>
                        <button
                            onClick={handleSkillsGapAnalysis}
                            disabled={isScanning}
                            className="bg-green-600 text-white font-semibold py-2 px-6 rounded-full transition-colors hover:bg-green-700 disabled:bg-gray-500 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                        >
                            {isScanning ? 'Analyzing...' : 'Analyze Skills'}
                        </button>
                        {skillsGapResult.length > 0 && (
                            <div className="mt-4">
                                <h3 className="text-md font-semibold text-red-400 mb-2">Identified Skills Gap</h3>
                                <ul className="list-disc list-inside space-y-1 text-gray-300">
                                    {skillsGapResult.map((skill, index) => (
                                        <li key={index}>{skill}</li>
                                    ))}
                                </ul>
                                <p className="text-sm text-blue-400 mt-3 font-semibold">
                                    Recommendations:
                                </p>
                                <p className="text-sm text-gray-300">
                                    Explore online courses on Coursera or Udemy to master these skills.
                                </p>
                            </div>
                        )}
                    </div>
                );
            case 'interview-prep':
                return (
                    <div className="p-4 space-y-4">
                        <h2 className="text-lg font-bold text-gray-100">AI Interview Prep</h2>
                        <p className="text-sm text-gray-400">Generate a list of likely interview questions based on the job description.</p>
                         <textarea
                            className="w-full h-24 rounded-lg p-3 text-gray-200 bg-gray-700 border border-gray-600 resize-none transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Paste the Job Description here..."
                            value={jdText}
                            onChange={(e) => setJdText(e.target.value)}
                        ></textarea>
                        <button
                            onClick={handleInterviewPrep}
                            disabled={isGenerating}
                            className="bg-green-600 text-white font-semibold py-2 px-6 rounded-full transition-colors hover:bg-green-700 disabled:bg-gray-500 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                        >
                            {isGenerating ? 'Generating...' : 'Generate Questions'}
                        </button>
                        {interviewQuestions.length > 0 && (
                            <div className="mt-4">
                                <h3 className="text-md font-semibold text-green-400 mb-2">Likely Interview Questions</h3>
                                <ul className="list-decimal list-inside space-y-2 text-gray-300">
                                    {interviewQuestions.map((q, index) => (
                                        <li key={index}>{q}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                );
            case 'dashboard':
            default:
                return (
                    <div className="p-4 space-y-4">
                        <h2 className="text-lg font-bold text-gray-100">Job Openings</h2>
                        <div className="space-y-4">
                            <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-semibold text-white">Software Engineer (AI)</h3>
                                    <span className="text-xs px-2 py-1 bg-green-500 rounded-full text-gray-900 font-bold">New</span>
                                </div>
                                <p className="text-sm text-gray-400">Google • Mountain View, CA</p>
                                <p className="text-sm text-gray-500 mt-2">Developing next-gen AI models for search and assistant products.</p>
                            </div>
                            <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-semibold text-white">Senior Data Scientist</h3>
                                    <span className="text-xs px-2 py-1 bg-blue-500 rounded-full text-gray-900 font-bold">Hot</span>
                                </div>
                                <p className="text-sm text-gray-400">Microsoft • Seattle, WA</p>
                                <p className="text-sm text-gray-500 mt-2">Leading a team to build predictive analytics models for enterprise clients.</p>
                            </div>
                            <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-semibold text-white">Machine Learning Intern</h3>
                                </div>
                                <p className="text-sm text-gray-400">Facebook • Menlo Park, CA</p>
                                <p className="text-sm text-gray-500 mt-2">Assist with data collection and model training for new product features.</p>
                            </div>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-950 text-gray-200 font-sans">
            <style>
                {`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
                
                body {
                    font-family: 'Inter', sans-serif;
                }
                .custom-scrollbar::-webkit-scrollbar {
                    width: 8px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: #1f2937;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background-color: #4b5563;
                    border-radius: 10px;
                    border: 2px solid #1f2937;
                }
                `}
            </style>
            <div className="w-full max-w-sm h-[600px] bg-gray-900 rounded-3xl shadow-2xl flex flex-col overflow-hidden">
                {/* Header */}
                <div className="flex justify-between items-center p-5 border-b border-gray-800 bg-gray-800">
                    <h1 className="text-xl font-bold text-white">CareerMate AI</h1>
                    <div className="flex space-x-4 text-gray-400">
                        <button className="hover:text-white transition-colors"><SearchIcon size={20} /></button>
                        <button className="hover:text-white transition-colors"><SettingsIcon size={20} /></button>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex border-b border-gray-800 bg-gray-800 text-gray-400">
                    <button
                        onClick={() => setActiveTab('dashboard')}
                        className={`flex-1 flex items-center justify-center py-4 text-sm font-medium transition-colors ${activeTab === 'dashboard' ? 'text-blue-400 border-b-2 border-blue-400' : 'hover:text-white'}`}
                    >
                        <GridIcon size={18} className="mr-2" /> Jobs
                    </button>
                    <button
                        onClick={() => setActiveTab('ats')}
                        className={`flex-1 flex items-center justify-center py-4 text-sm font-medium transition-colors ${activeTab === 'ats' ? 'text-blue-400 border-b-2 border-blue-400' : 'hover:text-white'}`}
                    >
                        <WrenchIcon size={18} className="mr-2" /> ATS
                    </button>
                    <button
                        onClick={() => setActiveTab('cv-cl')}
                        className={`flex-1 flex items-center justify-center py-4 text-sm font-medium transition-colors ${activeTab === 'cv-cl' ? 'text-blue-400 border-b-2 border-blue-400' : 'hover:text-white'}`}
                    >
                        <FileTextIcon size={18} className="mr-2" /> Generate
                    </button>
                    <button
                        onClick={() => setActiveTab('skills-gap')}
                        className={`flex-1 flex items-center justify-center py-4 text-sm font-medium transition-colors ${activeTab === 'skills-gap' ? 'text-blue-400 border-b-2 border-blue-400' : 'hover:text-white'}`}
                    >
                        <TrendingUpIcon size={18} className="mr-2" /> Skills
                    </button>
                    <button
                        onClick={() => setActiveTab('interview-prep')}
                        className={`flex-1 flex items-center justify-center py-4 text-sm font-medium transition-colors ${activeTab === 'interview-prep' ? 'text-blue-400 border-b-2 border-blue-400' : 'hover:text-white'}`}
                    >
                        <UsersIcon size={18} className="mr-2" /> Interview
                    </button>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto custom-scrollbar">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default App;
