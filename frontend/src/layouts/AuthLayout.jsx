import Navbar from "../components/Navbar";

export default function AuthLayout({ children, showNavbar = false }) {
  return (
    <div className="w-screen min-h-screen bg-gradient-to-r from-blue-100 to-indigo-200 flex flex-col">
      {showNavbar && <Navbar />}
      <div className="flex-1 flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}
