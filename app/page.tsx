import { redirect } from "next/navigation";

export default function Home() {
  return (
    <>
     <nav className="flex items-center justify-between border-b px-6 py-3">
      <h2 className="text-lg font-semibold">Exam CRUD</h2>
      <div className="flex items-center space-x-4">
        <a href="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900">Login</a>
        <a href="/register" className="text-sm font-medium text-gray-600 hover:text-gray-900">Register</a>
      </div>
    </nav>
    
    </>
  );
}

