import Link from "next/link";
import { Header } from "@/components/Header";
import { NavBar } from "@/components/NavBar";
import { MainContent } from "@/components/MainContent";
import { Footer } from "@/components/Footer";
import HeroSection from '@/components/HeroSection';


export default function Home() {
  return (


    <div className="flex flex-col min-h-screen">
      <Header />
      <NavBar />
      <main className="flex-grow"> 
        
        {/* places the image in the background of the main content */}
        <HeroSection backgroundUrl="vadim-sherbakov-d6ebY-faOO0-unsplash.jpg">
          <div className="text-center text-white space-y-4 px-4">
            <h1 className="text-4xl md:text-6xl font-bold">Welcome to TeachTeam</h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Become an experienced tutor or hire tutor applicants at the School of Computer Science.
            </p>
            <div className="flex gap-6 justify-center">
            <Link href="/Signin">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full transition duration-300 shadow-md">
              Sign in to get started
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