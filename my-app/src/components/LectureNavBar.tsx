import Link from "next/link";

export function LectureNavBar() {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      
      <Link href="/LectureHome" className="text-2xl font-bold text-black">
      TeachTeam 
      </Link>

      <ul className="flex space-x-6 justify-center font-medium">
        <li><Link href="/Lecturers" 
        className="transition duration-200 hover:text-indigo-600 hover:scale-105">
          Lecture Panel</Link></li>
        <li><Link href="/" 
        className="transition duration-200 hover:text-indigo-600 hover:scale-105">
          Sign out</Link></li>
        
      </ul>
    </nav>
  );
}