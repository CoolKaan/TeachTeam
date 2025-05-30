import Link from "next/link";

export function NavBar() {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      
      <Link href="/" className="text-2xl font-bold text-black">
      TeachTeam 
      </Link>

      <ul className="flex space-x-6 justify-center font-medium">

      
        <li><Link href="/Signin" 
        className="transition duration-200 hover:text-indigo-600 hover:scale-105">
          Sign in</Link></li>
        <li><Link href="/Signup" 
        className="transition duration-200 hover:text-indigo-600 hover:scale-105">
          Sign up</Link></li>
        
          
      </ul>
    </nav>
  );
}