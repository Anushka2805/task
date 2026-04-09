import Navbar from "./components/Navbar";
import CalendarGrid from "./components/CalendarGrid";
import Footer from "./components/Footer";

export default function Home() {
  return (

    <main className="min-h-screen px-4 md:px-10 relative overflow-hidden bg-[#05070d]">
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-purple-700/20 blur-[150px] rounded-full" />
      <div className="absolute top-[200px] right-[-100px] w-[500px] h-[500px] bg-indigo-700/20 blur-[150px] rounded-full" />
      <div className="relative z-10">
        <Navbar />
        <CalendarGrid />
        <Footer />
      </div>
    </main>
  );
}