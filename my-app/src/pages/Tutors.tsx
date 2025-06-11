import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TutorNavBar } from "@/components/TutorNavBar";
import { createApplication, getAllApplications } from "../services/api";
import { Application } from "../types/Application";

const availableCourses = [
  { code: "COSC1001", name: "Full Stack Development" },
  { code: "COSC1002", name: "Data Structures" },
  { code: "COSC1003", name: "Artificial Intelligence" },
  { code: "COSC1004", name: "Database Systems" }
];

export default function Tutors() {
  const [courseCode, setCourseCode] = useState("");
  const [role, setRole] = useState<"Tutor" | "Lab Assistant">("Tutor");
  const [availability, setAvailability] = useState<"Full-Time" | "Part-Time">("Part-Time");
  const [skills, setSkills] = useState<string[]>([]);
  const [academicCredentials, setAcademicCredentials] = useState("");
  const [previousRoles, setPreviousRoles] = useState<string[]>([]);
  const [qualifications, setQualifications] = useState("");
  const [expertise, setExpertise] = useState("");
  const [applications, setApplications] = useState<Application[]>([]);

  const handleApplicationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("User not logged in.");
      return;
    }

    if (!/^COSC\d{4}$/.test(courseCode)) {
      alert("Invalid course code format. Please use COSCxxxx.");
      return;
    }

    if (!academicCredentials) {
      alert("Please provide your academic credentials.");
      return;
    }

    try {
      await createApplication({
        userId: Number(userId),
        courseCode,
        role,
        availability,
        academicCredentials,
        skills,
        previousRoles,
        qualifications,
        expertise,
      });

      alert("Application submitted successfully!");

      setCourseCode("");
      setRole("Tutor");
      setAvailability("Part-Time");
      setSkills([]);
      setAcademicCredentials("");
      setPreviousRoles([]);
      setQualifications("");
      setExpertise("");

      fetchApplications();
    } catch (error) {
      console.error("Submission failed:", error);
      alert("Failed to submit application. Please try again.");
    }
  };

  const fetchApplications = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;

    try {
      const all = await getAllApplications();
      const filtered = all.filter(app => app.user?.id === Number(userId));
      setApplications(filtered);
    } catch (error) {
      console.error("Failed to fetch applications:", error);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleSkillChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSkills(prev => prev.includes(value) ? prev.filter(s => s !== value) : [...prev, value]);
  };

  const handlePreviousRolesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPreviousRoles(prev => prev.includes(value) ? prev.filter(r => r !== value) : [...prev, value]);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <TutorNavBar />

      <div className="p-8 flex flex-col md:flex-row gap-8 justify-between">
        {/* Form Section */}
        <div className="w-full md:w-1/2">
          <h1 className="text-4xl font-bold mb-6 text-indigo-700">Tutor Application</h1>

          <form onSubmit={handleApplicationSubmit} className="space-y-4">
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
              <label className="block mb-1 font-medium">Qualifications</label>
              <textarea
                className="w-full px-4 py-2 border rounded-md"
                value={qualifications}
                onChange={(e) => setQualifications(e.target.value)}
                placeholder="e.g., BSc in Computer Science, Cert IV in Teaching"
                required
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Expertise</label>
              <textarea
                className="w-full px-4 py-2 border rounded-md"
                value={expertise}
                onChange={(e) => setExpertise(e.target.value)}
                placeholder="e.g., Machine Learning, AI"
                required
              />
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
                {["Research Assistant", "Teaching Assistant", "Intern"].map((roleOption) => (
                  <label key={roleOption}>
                    <input
                      type="checkbox"
                      value={roleOption}
                      checked={previousRoles.includes(roleOption)}
                      onChange={handlePreviousRolesChange}
                      className="mr-1"
                    />
                    {roleOption}
                  </label>
                ))}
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

        {/* Display Section */}
        <div className="w-full md:w-1/2">
          <h2 className="text-2xl font-semibold mb-4">Your Past Applications</h2>
          {applications.length === 0 ? (
            <p>No applications submitted yet.</p>
          ) : (
            <ul className="space-y-4">
              {applications.map((app) => (
                <li key={app.id} className="border p-4 rounded-md bg-white shadow">
                  <p><strong>Ranked by Lecturers as:</strong> {"#"+app.rank}</p>
                  <p><strong>Course:</strong> {app.courseCode}</p>
                  <p><strong>Role:</strong> {app.role}</p>
                  <p><strong>Availability:</strong> {app.availability}</p>
                  <p><strong>Previous Roles:</strong> {app.previousRoles?.join(", ") || "N/A"}</p>
                  <p><strong>Skills:</strong> {app.skills?.join(", ") || "N/A"}</p>
                  <p><strong>Academic Credentials:</strong> {app.academicCredentials}</p>
                  <p><strong>Comments by Lecturers:</strong> {app.lecturerComment}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
