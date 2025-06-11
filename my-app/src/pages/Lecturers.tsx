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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // New state variables for filtering
  const [filterCandidateName, setFilterCandidateName] = useState<string>('');
  const [filterSessionType, setFilterSessionType] = useState<'' | 'Tutor' | 'Lab Assistant'>('');
  const [filterAvailability, setFilterAvailability] = useState<'' | 'Full-Time' | 'Part-Time'>('');
  const [filterSkill, setFilterSkill] = useState<string>('');

  // State variables for sorting
  const [sortBy, setSortBy] = useState<'courseName' | 'availability' | 'candidateName'>('courseName');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('ASC');

  // State variables for visual representation
  const [mostChosenApplicant, setMostChosenApplicant] = useState<Application | null>(null);
  const [leastChosenApplicant, setLeastChosenApplicant] = useState<Application | null>(null);
  const [unselectedApplicantsCount, setUnselectedApplicantsCount] = useState<number>(0);
  const [unselectedApplicantsList, setUnselectedApplicantsList] = useState<Application[]>([]);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const params: any = {};
      // Get userId from localStorage
      const userId = localStorage.getItem('userId');
      if (userId) {
        params.lecturerId = Number(userId);
      }

      // Add filtering parameters if they exist
      if (filterCandidateName) params.candidateName = filterCandidateName;
      if (filterSessionType) params.sessionType = filterSessionType;
      if (filterAvailability) params.availability = filterAvailability;
      if (filterSkill) params.skill = filterSkill;

      // Add sorting parameters
      params.sortBy = sortBy;
      params.sortOrder = sortOrder;

      const data = await getAllApplications(params);
      setApplications(data);

      // --- Calculate and Set Visual Representation Data ---
      const rankedApplications = data.filter(app => app.rank !== null && app.rank !== undefined);
      const unrankedApplications = data.filter(app => app.rank === null || app.rank === undefined);

      setUnselectedApplicantsCount(unrankedApplications.length);
      setUnselectedApplicantsList(unrankedApplications);

      if (rankedApplications.length > 0) {
        // Most chosen (lowest rank number)
        const mostChosen = rankedApplications.reduce((prev, current) => 
          (prev.rank !== undefined && current.rank !== undefined && prev.rank < current.rank) ? prev : current
        );
        setMostChosenApplicant(mostChosen);

        // Least chosen (highest rank number)
        const leastChosen = rankedApplications.reduce((prev, current) => 
          (prev.rank !== undefined && current.rank !== undefined && prev.rank > current.rank) ? prev : current
        );
        setLeastChosenApplicant(leastChosen);
      } else {
        setMostChosenApplicant(null);
        setLeastChosenApplicant(null);
      }

    } catch (err: any) {
      console.error("Failed to fetch applications:", err);
      setError("Failed to load applications.");
      setApplications([]);
      // Reset visual representation data on error
      setMostChosenApplicant(null);
      setLeastChosenApplicant(null);
      setUnselectedApplicantsCount(0);
      setUnselectedApplicantsList([]);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchApplications();
  }, [sortBy, sortOrder]); // Only refetch when sorting changes

  // Changing application values (rank and lecturerComment)
  const updateField = async (id: number, field: "rank" | "lecturerComment", value: any) => {
    const updatedApps = applications.map((app) =>
      app.id === id ? { ...app, [field]: value } : app
    );
    setApplications(updatedApps);
    
    try {
      await updateApplication(id, { [field]: value });
    } catch (err) {
      console.error(`Failed to update field ${field} for application ${id}:`, err);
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

        {/* Visual Representation Section */}
        <div className="bg-white bg-opacity-90 p-6 rounded-2xl mb-10 text-gray-800">
          <h2 className="text-2xl font-semibold mb-4">Applicant Statistics</h2>
          <p><strong>Most Chosen Applicant:</strong> 
            {mostChosenApplicant ? 
              `${mostChosenApplicant.user?.name || 'N/A'} (Rank: ${mostChosenApplicant.rank}) - Course: ${availableCourses.find(c => c.code === mostChosenApplicant.courseCode)?.name || "Unknown"}` 
              : 'N/A'}
          </p>
          <p><strong>Least Chosen Applicant:</strong> 
            {leastChosenApplicant ? 
              `${leastChosenApplicant.user?.name || 'N/A'} (Rank: ${leastChosenApplicant.rank}) - Course: ${availableCourses.find(c => c.code === leastChosenApplicant.courseCode)?.name || "Unknown"}` 
              : 'N/A'}
          </p>
          <p><strong>Applicants Not Yet Selected (Count):</strong> {unselectedApplicantsCount}</p>
          {unselectedApplicantsList.length > 0 && (
            <div>
              <p className="font-medium mt-2">Details of Unselected Applicants:</p>
              <ul className="list-disc list-inside">
                {unselectedApplicantsList.map(app => (
                  <li key={app.id}>{app.user?.name || 'N/A'} - Course: {availableCourses.find(c => c.code === app.courseCode)?.name || "Unknown"}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="bg-white bg-opacity-90 p-6 rounded-2xl mb-10">
          <h2 className="text-2xl font-semibold mb-4">Filter Applications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {/* Search by candidate name */}
            <input
              type="text"
              placeholder="Filter by Candidate Name"
              value={filterCandidateName}
              onChange={(e) => setFilterCandidateName(e.target.value)}
              className="bg-white w-full px-4 py-2 border rounded-md"
            />

            {/* Filter by session type */}
            <select
              value={filterSessionType}
              onChange={(e) => setFilterSessionType(e.target.value as '' | 'Tutor' | 'Lab Assistant')}
              className="bg-white w-full px-4 py-2 border rounded-md"
            >
              <option value="">All Session Types</option>
              <option value="Tutor">Tutor</option>
              <option value="Lab Assistant">Lab Assistant</option>
            </select>

            {/* Filter by availability */}
            <select
              value={filterAvailability}
              onChange={(e) => setFilterAvailability(e.target.value as '' | 'Full-Time' | 'Part-Time')}
              className="bg-white w-full px-4 py-2 border rounded-md"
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
              className="bg-white w-full px-4 py-2 border rounded-md"
            />
          </div>

          {/* Apply Filter Button */}
          <button
            onClick={fetchApplications}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md transition duration-300"
          >
            Click here to apply filter
          </button>
        </div>

        <div className="bg-white bg-opacity-90 p-6 rounded-2xl mb-10">
          <h2 className="text-2xl font-semibold mb-4">Sort Applications</h2>
          <div className="flex gap-4">
            {/* Sort by */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'courseName' | 'availability' | 'candidateName')}
              className="bg-white px-4 py-2 border rounded-md"
            >
              <option value="courseName">Sort by Course</option>
              <option value="availability">Sort by Availability</option>
              <option value="candidateName">Sort by Candidate Name</option>
            </select>

            {/* Sort Order */}
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'ASC' | 'DESC')}
              className="bg-white px-4 py-2 border rounded-md"
            >
              <option value="ASC">Ascending</option>
              <option value="DESC">Descending</option>
            </select>
          </div>
        </div>

        {applications.length === 0 ? (
          <div className="text-white"><p>No matching applicants found.</p></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {applications.map((app) => (
              <div key={app.id} className="bg-white bg-opacity-90 border border-white p-6 rounded-2xl">
                <h3 className="text-xl font-semibold text-gray-800">
                  {availableCourses.find(course => course.code === app.courseCode)?.name || "Unknown Course"}
                </h3>
                <p className="text-gray-600"><strong>Name:</strong> {app.user?.name || "N/A"}</p>
                <p className="text-gray-600"><strong>Application ID:</strong> {app.id}</p>
                <p className="text-gray-600"><strong>Role:</strong> {app.role}</p>
                <p className="text-gray-600"><strong>Previous Roles:</strong> {app.previousRoles?.join(", ") || "N/A"}</p>
                <p className="text-gray-600"><strong>Availability:</strong> {app.availability}</p>
                <p className="text-gray-600"><strong>Skills:</strong> {app.skills?.join(", ") || "N/A"}</p>
                <p className="text-gray-600"><strong>Academic Credentials:</strong> {app.academicCredentials}</p>

                <div className="mt-4 space-y-4">
                  <div className="flex-1">
                    <label className="block font-medium">Rank this candidate:</label>
                    <input
                      type="number"
                      className="w-full px-4 py-2 border rounded-md"
                      value={app.rank || ""}
                      onChange={(e) => updateField(app.id as number, "rank", parseInt(e.target.value) || 0)}
                      min={1}
                      max={applications.length}
                    />
                  </div>
                  
                  <div className="flex-1">
                    <label className="block font-medium">Leave feedback:</label>
                    <textarea
                      className="w-full px-4 py-2 border rounded-md"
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
