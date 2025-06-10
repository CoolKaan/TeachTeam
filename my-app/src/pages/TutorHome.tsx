import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { TutorNavBar } from "@/components/TutorNavBar";
import { MainContent } from "@/components/MainContent";
import { Footer } from "@/components/Footer";
import HeroSection from '@/components/HeroSection';
import { getUserById } from "../services/api";
import { User } from "../types/User";

export default function TutorHome() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userId = localStorage.getItem('userId');
        if (userId) {
          const userData = await getUserById(Number(userId));
          setUser(userData);
        }
      } catch (error) {
        console.error('Failed to fetch user data:', error);
      }
    };

    fetchUser();
  }, []);

  return (

    <div className="flex flex-col min-h-screen">
      <Header />
      <TutorNavBar />
      <main className="flex-grow"> 
        
        <HeroSection backgroundUrl="darya-tryfanava-d55fhArDES0-unsplash.jpg">
          <div className="text-center text-white space-y-4 px-4">
            <h1 className="text-4xl md:text-6xl font-bold">Welcome {user?.name || 'potential tutor'}</h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto">
              Apply to be a tutor and showcase your skills to lecturers at the School of Computer Science.
            </p>
            <div className="flex gap-6 justify-center">
            <Link href="/Tutors">
            <button className="bg-blue-600 hover:bg-blue-600 text-white px-6 py-2 rounded-full transition duration-300 shadow-md">
              Become a tutor now!
            </button>
            </Link>
            
          </div>
        </div>
        </HeroSection>

        
        <MainContent />
        

      </main>

      <Footer />

    </div>


    // <div className="flex flex-col min-h-screen">
    //   <Header />
    //   <NavBar />
    //   <main className="flex-grow">
    //     <MainContent />
    //   </main>
    //   <Footer />
    // </div>
  );
}