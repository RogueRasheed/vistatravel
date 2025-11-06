import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/NavBar"; // Make sure the file name matches (case sensitive on some systems)
import BgImg from "../images/Oceans.jpg"

export default function LandingPage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-transparent"
    style={{
      backgroundImage: `url(${BgImg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
    >
      <Navbar />

      <main className="pt-20 md:pt-[100px] flex flex-col items-center">
        <HeroSection />
      </main>
      <footer className="bg-white mt-20 pt-16 pb-10">
        <Footer/>
      </footer>
    </div>
  );
}

 
