import { NavLink } from "react-router";

export function DashboardNav() {
    return (
        <aside className="min-h-screen w-64 shrink-0 border-r border-border bg-surface px-4 py-6">
            <nav aria-label="Dashboard navigation">
                <NavLink
                    to="/dashboard/projects"
                    end
                    className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                            isActive
                                ? "bg-accent-soft text-accent"
                                : "text-text-muted hover:bg-surface-muted hover:text-text"
                        }`
                    }
                >
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-5 w-5"
                    >
                        <path
                            d="M3.75 6.75A1.5 1.5 0 0 1 5.25 5.25h4l2 2h7.5a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-13a1.5 1.5 0 0 1-1.5-1.5v-11Z"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <span>Projects</span>
                </NavLink>
            </nav>
        </aside>
    );
}
