import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TutorNavBar } from "@/components/TutorNavBar";

const availableCourses = [
  { code: "COSC1001", name: "Full Stack Development" },
  { code: "COSC1002", name: "Data Structures" },
  { code: "COSC1003", name: "Artificial Intelligence" },
  { code: "COSC1004", name: "Database Systems" }
];

const STORAGE_KEY = "tt_applicants"; //use the same storage key as lecturers page

type Application = {
  applicationId: number;
  name: string;
  courseCode: string;
  role: "Tutor" | "Lab Assistant";
  availability: "Full-Time" | "Part-Time";
  skills: string[];
  academicCredentials: string;
  previousRoles: string[];
};

export default function Tutors() {
  const [name, setName] = useState("");
  const [courseCode, setCourseCode] = useState("");
  const [role, setRole] = useState<"Tutor" | "Lab Assistant">("Tutor");
  const [availability, setAvailability] = useState<"Full-Time" | "Part-Time">("Part-Time");
  const [skills, setSkills] = useState<string[]>([]);
  const [academicCredentials, setAcademicCredentials] = useState("");
  const [previousRoles, setPreviousRoles] = useState<string[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);

  //Load data on page open
  useEffect(() => {
    const syncWithStorage = () => {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            //console.log("Applications loaded from localStorage");
            setApplications(parsed);
          }
        } catch (err) {
          console.error("Failed to parse applications:", err);
          setApplications([]);
        }
      } else {
        setApplications([]);
        //console.log("No existing data from localStorage");
      }
    };

    syncWithStorage();

    window.addEventListener("focus", syncWithStorage);
    return () => window.removeEventListener("focus", syncWithStorage);
  }, []);

  //Only update localStorage if there’s at least one application
  useEffect(() => {
    if (applications.length > 0) {
      //console.log("Saved applications to localStorage");
      localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
    }
  }, [applications]);

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const courseCodePattern = /^COSC\d{4}$/;
    if (!courseCodePattern.test(courseCode)) {
      alert("Invalid course code format. Please use COSCxxxx.");
      return;
    }

    if (!academicCredentials) {
      alert("Please provide your academic credentials.");
      return;
    }

    //Generate a new application ID everytime a new application is made
    const newApplicationId = applications.length > 0 ? applications[applications.length - 1].applicationId + 1 : 1;

    const newApplication: Application = {
      applicationId: newApplicationId,
      name,
      courseCode,
      role,
      availability,
      skills,
      academicCredentials,
      previousRoles,
    };

    setApplications((prev) => [...prev, newApplication]);
    alert("Application submitted successfully!");

    //Clear the fields
    //console.log("Resetting form");
    setName("");
    setCourseCode("");
    setRole("Tutor");
    setAvailability("Part-Time");
    setSkills([]);
    setAcademicCredentials("");
    setPreviousRoles([]);
  };

  const handleSkillChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSkills((prevSkills) =>
      prevSkills.includes(value)
        ? prevSkills.filter((skill) => skill !== value)
        : [...prevSkills, value]
    );
  };

  const handlePreviousRolesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPreviousRoles((prevRoles) =>
      prevRoles.includes(value)
        ? prevRoles.filter((role) => role !== value)
        : [...prevRoles, value]
    );
  };

  return (
    <div className="flex flex-col min-h-screen">

      <Header/>
      <TutorNavBar/>

      <div className="p-8 max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10 text-indigo-700">Tutor Application</h1>

        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Previous Applications:</h2>
          {applications.length === 0 ? (
            <p>No previous applications submitted.</p>
          ) : (
            <div className="space-y-4">

                {applications.map((application) => (
                  <div key={application.applicationId} className="border border-gray-300 p-6 rounded-2xl shadow-lg bg-white">
                    <h3 className="text-xl font-semibold text-gray-800">
                      {application.courseCode}: {availableCourses.find(course => course.code === application.courseCode)?.name || "Unknown Course"}
                    </h3>
                    <p className="text-gray-600"><strong>Application ID:</strong> {application.applicationId}</p>
                    <p className="text-gray-600"><strong>Name:</strong> {application.name}</p>
                    <p className="text-gray-600"><strong>Role:</strong> {application.role}</p>
                    <p className="text-gray-600"><strong>Availability:</strong> {application.availability}</p>
                    <p className="text-gray-600"><strong>Skills:</strong> {application.skills?.length ? application.skills.join(", ") : "No skills provided"}</p>
                    <p className="text-gray-600"><strong>Academic Credentials:</strong> {application.academicCredentials}</p>
                    <p className="text-gray-600"><strong>Previous Roles:</strong> {application.previousRoles?.length ? application.previousRoles.join(", ") : "No previous roles"}</p>
                  </div>
                ))}

            </div>
          )}
        </div>

        <form onSubmit={handleApplicationSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="Enter your name"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Course Code</label>
            <select
              className="w-full px-4 py-2 border rounded-md"
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value)}
              required
            >
              <option value="">Select a course...</option>
              {availableCourses.map((course) => (
                <option key={course.code} value={course.code}>
                  {course.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-1 font-medium">Role</label>
            <select
              className="w-full px-4 py-2 border rounded-md"
              value={role}
              onChange={(e) => setRole(e.target.value as "Tutor" | "Lab Assistant")}
              required
            >
              <option value="Tutor">Tutor</option>
              <option value="Lab Assistant">Lab Assistant</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 font-medium">Availability</label>
            <select
              className="w-full px-4 py-2 border rounded-md"
              value={availability}
              onChange={(e) => setAvailability(e.target.value as "Full-Time" | "Part-Time")}
              required
            >
              <option value="Part-Time">Part-Time</option>
              <option value="Full-Time">Full-Time</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 font-medium">Skills</label>
            <div className="flex flex-wrap gap-4">
              {["JavaScript", "TypeScript", "React", "Node.js", "SQL", "C++"].map((skill) => (
                <label key={skill}>
                  <input
                    type="checkbox"
                    value={skill}
                    checked={skills.includes(skill)}
                    onChange={handleSkillChange}
                    className="mr-1"
                  />
                  {skill}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block mb-1 font-medium">Academic Credentials</label>
            <textarea
              className="w-full px-4 py-2 border rounded-md"
              value={academicCredentials}
              onChange={(e) => setAcademicCredentials(e.target.value)}
              placeholder="Please provide your academic qualifications"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Previous Roles</label>
            <div className="flex flex-wrap gap-4">
              <label>
                <input
                  type="checkbox"
                  value="Research Assistant"
                  checked={previousRoles.includes("Research Assistant")}
                  onChange={handlePreviousRolesChange}
                  className="mr-1"
                />
                Research Assistant
              </label>
              <label>
                <input
                  type="checkbox"
                  value="Teaching Assistant"
                  checked={previousRoles.includes("Teaching Assistant")}
                  onChange={handlePreviousRolesChange}
                  className="mr-1"
                />
                Teaching Assistant
              </label>
              <label>
                <input
                  type="checkbox"
                  value="Intern"
                  checked={previousRoles.includes("Intern")}
                  onChange={handlePreviousRolesChange}
                  className="mr-1"
                />
                Intern
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
          >
            Submit Application
          </button>
        </form>
      </div>

      <Footer/>

    </div>
  );
}
