import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getItem } from "../utils/auth";

export default function DashboardLayout({ children }) {
  const role = getItem("role");
  
  return (
    <div className="w-screen h-screen flex flex-col bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Navbar />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar role={role} />
        <main className="flex-1 p-6 overflow-auto bg-gray-50 dark:bg-gray-800">
          {children}
        </main>
      </div>
    </div>
  );
}