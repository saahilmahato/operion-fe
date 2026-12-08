import { Outlet } from "react-router";
import { DashboardNav } from "../features/dashboard/components/dashboard-nav";

export default function Dashboard() {
    return (
        <div className="flex min-h-screen">
            <DashboardNav />
            <main className="min-w-0 flex-1 p-8">
                <Outlet />
            </main>
        </div>
    );
}
