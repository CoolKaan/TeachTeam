import { useState, useEffect } from "react";
import { LectureNavBar } from "@/components/LectureNavBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getAllApplications, updateApplication } from "../services/api";
import { Application } from "../types/Application"; // Import from types

const availableCourses = [
  { code: "COSC1001", name: "Full Stack Development" },
  { code: "COSC1002", name: "Data Structures" },
  { code: "COSC1003", name: "Artificial Intelligence" },
  { code: "COSC1004", name: "Database Systems" }
];

// Remove localStorage key as we will use the backend API
// const STORAGE_KEY = "tt_applicants";

// Remove the local Application type definition as we will import from types
// export type Application = { ... }

export default function LecturerPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState<"courseCode" | "availability">("courseCode");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Load data from backend API on page open
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const data = await getAllApplications();
        // Assuming application object from backend has courseCode and other fields needed for display/filtering
        setApplications(data);
      } catch (err: any) {
        console.error("Failed to fetch applications:", err);
        setError("Failed to load applications.");
        setApplications([]);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []); // Empty dependency array means this runs once on mount

  // Changing application values (rank and lecturerComment)
  const updateField = async (id: number, field: "rank" | "lecturerComment", value: any) => {
    const updatedApps = applications.map((app) =>
      // Use app.id from backend instead of app.applicationId if your backend returns 'id'
      app.id === id ? { ...app, [field]: value } : app
    );
    setApplications(updatedApps);
    
    // Send update to the backend API
    try {
      await updateApplication(id, { [field]: value });
      // console.log(`Updated field ${field} for application ${id}`);
    } catch (err) {
      console.error(`Failed to update field ${field} for application ${id}:`, err);
      // Optionally revert local state or show an error message to the user
    }
  };

  //Sort and filter applications depending on what the user selects here
  const filteredApps = applications
    .filter((app) => {
      // Assuming application object from backend has courseCode, name, availability, skills
      const course = availableCourses.find((c) => c.code === app.courseCode)?.name || "";
      return (
        course.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) || // Assuming user relation is loaded and has name
        app.availability?.toLowerCase().includes(searchTerm.toLowerCase()) || // Assuming availability exists on backend Application
        // Assuming skills exists on backend Application or is derived
        // If skills is not on backend Application, this filter might need adjustment
        app.skills?.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    })
    .sort((a, b) => {
      // Assuming courseCode and availability exist on backend Application
      if (sortKey === "courseCode") return (a.courseCode || "").localeCompare(b.courseCode || "");
      if (sortKey === "availability") return (a.availability || "").localeCompare(b.availability || "");
      return 0;
    });
    //console.log("Filtered and sorted applications");

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <LectureNavBar />
        <div className="flex-grow flex items-center justify-center">
          <p className="text-white text-xl">Loading applications...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
       <div className="flex flex-col min-h-screen">
        <Header />
        <LectureNavBar />
        <div className="flex-grow flex items-center justify-center">
          <p className="text-red-500 text-xl">Error loading applications: {error}</p>
        </div>
        <Footer />
      </div>
    );
  }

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
              // Use app.id from backend instead of app.applicationId
              <div key={app.id} className="bg-white bg-opacity-90 border border-white p-6 rounded-2xl">
                <h3 className="text-xl font-semibold text-gray-800">
                  {availableCourses.find(course => course.code === app.courseCode)?.name || "Unknown Course"}
                </h3>
                {/* Use app.user?.name and app.id from backend */}
                <p className="text-gray-600"><strong>Name:</strong> {app.user?.name || "N/A"}</p>
                <p className="text-gray-600"><strong>Application ID:</strong> {app.id}</p>
                {/* Assuming role, previousRoles, availability, skills exist on backend Application */}
                <p className="text-gray-600"><strong>Role:</strong> {app.role}</p>
                <p className="text-gray-600"><strong>Previous Roles:</strong> {app.previousRoles?.join(", ") || "N/A"}</p>
                <p className="text-gray-600"><strong>Availability:</strong> {app.availability}</p>
                <p className="text-gray-600"><strong>Skills:</strong> {app.skills?.join(", ") || "N/A"}</p>
                <p className="text-gray-600"><strong>Academic Credentials:</strong> {app.academicCredentials}</p>

                <div className="mt-4 flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    {/* displays a ranking system for the lecturer to place prefernces for different tutor applicants */}
                    <label className="block font-medium">Rank this candiate:</label>
                    <input
                      type="number"
                      className="w-full px-4 py-2 border rounded-md"
                      // Use app.rank from backend
                      value={app.rank || ""}
                      onChange={(e) => updateField(app.id as number, "rank", parseInt(e.target.value) || 0)}
                      // Adjust max value based on the number of applications from backend
                      min={1}
                      max={applications.length}
                    />
                  </div>
                  
                  <div className="flex-1">
                    {/* lets the lecturer to create comments/feedback for the applicants */}
                    <label className="block font-medium">Leave feedback:</label>
                    <textarea
                      className="w-full px-4 py-2 border rounded-md"
                      // Use app.lecturerComment from backend
                      value={app.lecturerComment || ""}
                      onChange={(e) => updateField(app.id as number, "lecturerComment", e.target.value)}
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
