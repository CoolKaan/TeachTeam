import { useState, useEffect } from "react";
import { LectureNavBar } from "@/components/LectureNavBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const availableCourses = [
  { code: "COSC1001", name: "Full Stack Development" },
  { code: "COSC1002", name: "Data Structures" },
  { code: "COSC1003", name: "Artificial Intelligence" },
  { code: "COSC1004", name: "Database Systems" }
];

const STORAGE_KEY = "tt_applicants"; //use the same storage key as tutors page

export type Application = {
  applicationId: number;
  name: string;
  courseCode: string;
  role: "Tutor" | "Lab Assistant";
  availability: "Full-Time" | "Part-Time";
  skills: string[];
  academicCredentials: string;
  previousRoles?: string[];
  rank?: number;
  comment?: string;
};

export default function LecturerPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState<"courseCode" | "availability">("courseCode");
  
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

  //Changing application values (rank and comment)
  const updateField = (id: number, field: keyof Application, value: any) => {
    const updatedApps = applications.map((app) =>
      app.applicationId === id ? { ...app, [field]: value } : app
    );
    setApplications(updatedApps);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedApps));
    //console.log("Saved updated applications to localStorage");
  };

  //Sort and filter applications depending on what the user selects here
  const filteredApps = applications
    .filter((app) => {
      const course = availableCourses.find((c) => c.code === app.courseCode)?.name || "";
      return (
        course.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.availability.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.skills.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    })
    .sort((a, b) => {
      if (sortKey === "courseCode") return a.courseCode.localeCompare(b.courseCode);
      if (sortKey === "availability") return a.availability.localeCompare(b.availability);
      return 0;
    });
    //console.log("Filtered and sorted applications");

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <LectureNavBar />

      <div className="relative bg-cover bg-center min-h-screen" style={{ backgroundImage: "url('inaki-del-olmo-NIJuEQw0RKg-unsplash.jpg')" }}>
        
        


      <div className="relative z-10 p-8 max-w-15xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10 text-white">Tutor Applicants</h1>

        <div className="mb-6 flex flex-col sm:flex-row justify-between gap-4">
          
          <input
          
            type="text"
            placeholder="Search by course, name, skill, availability..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className=" bg-white bg-opacity-90 w-full sm:w-2/3 px-4 py-2 border rounded-md"
          />

          <select
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value as "courseCode" | "availability")}
            className="absolute top-4 right-4 bg-white bg-opacity-90 px-4 py-2 border rounded-md"
          >
            <option value="courseCode">Sort by Course</option>
            <option value="availability">Sort by Availability</option>
          </select>
          
        </div>

        {filteredApps.length === 0 ? (
          <div className="text-white"><p>No matching applicants found.</p>
          </div>
        ) : (

          //Displays the applicants in a grid layout
          <div className="grid grid-cols-3 gap-10">
            {filteredApps.map((app) => (
              <div key={app.applicationId} className="bg-white bg-opacity-90 border border-white p-6 rounded-2xl">
                <h3 className="text-xl font-semibold text-gray-800">
                  {availableCourses.find(course => course.code === app.courseCode)?.name || "Unknown Course"}
                </h3>
                <p className="text-gray-600"><strong>Name:</strong> {app.name || "N/A"}</p>
                <p className="text-gray-600"><strong>Application ID:</strong> {app.applicationId}</p>
                <p className="text-gray-600"><strong>Role:</strong> {app.role}</p>
                <p className="text-gray-600"><strong>Previous Roles:</strong> {app.previousRoles?.join(", ") || "N/A"}</p>
                <p className="text-gray-600"><strong>Availability:</strong> {app.availability}</p>
                <p className="text-gray-600"><strong>Skills:</strong> {app.skills.join(", ")}</p>
                <p className="text-gray-600"><strong>Academic Credentials:</strong> {app.academicCredentials}</p>

                <div className="mt-4 flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    {/* displays a ranking system for the lecturer to place prefernces for different tutor applicants */}
                    <label className="block font-medium">Rank this candiate:</label>
                    <input
                      type="number"
                      className="w-full px-4 py-2 border rounded-md"
                      value={app.rank || ""}
                      onChange={(e) => updateField(app.applicationId, "rank", parseInt(e.target.value) || 0)}
                      min={1}
                      max={applications.length}
                    />
                  </div>
                  
                  <div className="flex-1">
                    {/* lets the lecturer to create comments/feedback for the applicants */}
                    <label className="block font-medium">Leave feedback:</label>
                    <textarea
                      className="w-full px-4 py-2 border rounded-md"
                      value={app.comment || ""}
                      onChange={(e) => updateField(app.applicationId, "comment", e.target.value)}
                      placeholder="Leave feedback for this applicant..."
                    />
                  </div>
                </div>
              </div>
            )

            )
            
            }
          </div>
        )
        
        }
      </div>
      </div>
      <Footer />
    </div>
  );
}
