import Link from "next/link";

export function TutorNavBar() {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      
      <Link href="/TutorHome" className="text-2xl font-bold text-black">
      TeachTeam 
      </Link>

      <ul className="flex space-x-6 justify-center font-medium">
        <li><Link href="/Tutors" 
        className="transition duration-200 hover:text-indigo-600 hover:scale-105">
          Apply as Tutor</Link></li>
        <li><Link href="/" 
        className="transition duration-200 hover:text-indigo-600 hover:scale-105">
          Sign out</Link></li>
        
      </ul>
    </nav>
  );
}