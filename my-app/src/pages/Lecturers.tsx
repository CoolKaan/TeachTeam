import { useState, useEffect } from "react";
import { LectureNavBar } from "@/components/LectureNavBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getAllApplications, updateApplication } from "../services/api";
import { Application } from "../types/Application"; // Import from types
import useDebounce from "../hooks/useDebounce"; // Import the custom hook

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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // New state variables for filtering
  const [filterCandidateName, setFilterCandidateName] = useState<string>('');
  const [filterSessionType, setFilterSessionType] = useState<'' | 'Tutor' | 'Lab Assistant'>('');
  const [filterAvailability, setFilterAvailability] = useState<'' | 'Full-Time' | 'Part-Time'>('');
  const [filterSkill, setFilterSkill] = useState<string>('');

  // Debounced values for text inputs
  const debouncedCandidateName = useDebounce(filterCandidateName, 500); // 500ms debounce
  const debouncedSkill = useDebounce(filterSkill, 500); // 500ms debounce

  // State variables for sorting
  const [sortBy, setSortBy] = useState<'courseName' | 'availability' | 'candidateName'>('courseName');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('ASC');

  useEffect(() => {
    const fetchApplications = async () => {
      setLoading(true);
      try {
        const params: any = {};
        // Add filtering parameters if they exist, using debounced values for text inputs
        if (debouncedCandidateName) params.candidateName = debouncedCandidateName;
        if (filterSessionType) params.sessionType = filterSessionType;
        if (filterAvailability) params.availability = filterAvailability;
        if (debouncedSkill) params.skill = debouncedSkill;

        // Add sorting parameters
        params.sortBy = sortBy;
        params.sortOrder = sortOrder;

        const data = await getAllApplications(params);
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
  }, [debouncedCandidateName, filterSessionType, filterAvailability, debouncedSkill, sortBy, sortOrder]);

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
          {/* Search by candidate name */}
          <input
            type="text"
            placeholder="Filter by Candidate Name"
            value={filterCandidateName}
            onChange={(e) => setFilterCandidateName(e.target.value)}
            className="bg-white bg-opacity-90 w-full px-4 py-2 border rounded-md"
          />

          {/* Filter by session type */}
          <select
            value={filterSessionType}
            onChange={(e) => setFilterSessionType(e.target.value as '' | 'Tutor' | 'Lab Assistant')}
            className="bg-white bg-opacity-90 w-full px-4 py-2 border rounded-md"
          >
            <option value="">All Session Types</option>
            <option value="Tutor">Tutor</option>
            <option value="Lab Assistant">Lab Assistant</option>
          </select>

          {/* Filter by availability */}
          <select
            value={filterAvailability}
            onChange={(e) => setFilterAvailability(e.target.value as '' | 'Full-Time' | 'Part-Time')}
            className="bg-white bg-opacity-90 w-full px-4 py-2 border rounded-md"
          >
            <option value="">All Availabilities</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
          </select>

          {/* Filter by skill set */}
          <input
            type="text"
            placeholder="Filter by Skill"
            value={filterSkill}
            onChange={(e) => setFilterSkill(e.target.value)}
            className="bg-white bg-opacity-90 w-full px-4 py-2 border rounded-md"
          />
        </div>

        <div className="mb-6 flex flex-col sm:flex-row justify-end gap-4">
          {/* Sort by */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'courseName' | 'availability' | 'candidateName')}
            className="bg-white bg-opacity-90 px-4 py-2 border rounded-md"
          >
            <option value="courseName">Sort by Course</option>
            <option value="availability">Sort by Availability</option>
            <option value="candidateName">Sort by Candidate Name</option>
          </select>

          {/* Sort Order */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'ASC' | 'DESC')}
            className="bg-white bg-opacity-90 px-4 py-2 border rounded-md"
          >
            <option value="ASC">Ascending</option>
            <option value="DESC">Descending</option>
          </select>
        </div>

        {applications.length === 0 ? (
          <div className="text-white"><p>No matching applicants found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {applications.map((app) => (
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
            ))}
          </div>
        )}
      </div>
      </div>
      <Footer />
    </div>
  );
}
