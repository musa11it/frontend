import { Outlet, Link } from 'react-router-dom';

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-[#1e1e2f] text-gray-800 dark:text-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-[#111827] shadow-md p-4">
        <h2 className="text-xl font-bold mb-6">Dashboard</h2>
        <nav>
          <ul className="space-y-3">
            <li><Link to="/dashboard">Overview</Link></li>
            <li><Link to="/dashboard/settings">Settings</Link></li>
          </ul>
        </nav>
      </aside>

      {/* Main area */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;