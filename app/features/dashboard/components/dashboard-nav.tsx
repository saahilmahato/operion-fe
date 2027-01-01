import { NavLink } from "react-router";
import {
    Activity,
    BarChart3,
    CheckSquare,
    CircleHelp,
    FolderKanban,
    LayoutDashboard,
    Settings,
    Users,
    Zap,
    FileText,
} from "lucide-react";

const navigation = [
    {
        label: "WORKSPACE",
        items: [
            {
                name: "Overview",
                path: "/dashboard/overview",
                icon: LayoutDashboard,
                end: true,
            },
            {
                name: "Projects",
                path: "/dashboard/projects",
                icon: FolderKanban,
            },
            {
                name: "Tasks",
                path: "/dashboard/tasks",
                icon: CheckSquare,
            },
        ],
    },
    {
        label: "MANAGEMENT",
        items: [
            {
                name: "Team",
                path: "/dashboard/team",
                icon: Users,
            },
            {
                name: "Activity",
                path: "/dashboard/activity",
                icon: Activity,
            },
        ],
    },
    {
        label: "INSIGHTS",
        items: [
            {
                name: "Reports",
                path: "/dashboard/reports",
                icon: BarChart3,
            },
            {
                name: "Documents",
                path: "/dashboard/documents",
                icon: FileText,
            },
        ],
    },
];

const navItemClass = ({ isActive }: { isActive: boolean }) =>
    [
        "group relative flex h-10 items-center gap-3 rounded-md px-3",
        "text-[13px] font-medium transition-colors duration-150",
        isActive ? "bg-[#263e61] text-white" : "text-[#c3d0df] hover:bg-[#22344b] hover:text-white",
    ].join(" ");

export function DashboardNav() {
    return (
        <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-[#34445a] bg-[#172438]">
            {/* Brand */}
            <div className="flex h-16 shrink-0 items-center gap-3 border-b border-[#34445a] px-5">
                <div className="flex size-9 items-center justify-center rounded-lg bg-[#2563eb] text-white">
                    <Zap size={19} strokeWidth={2.2} />
                </div>

                <span className="text-lg font-bold tracking-tight text-white">Operion</span>
            </div>

            {/* Navigation */}
            <nav
                aria-label="Dashboard navigation"
                className="flex-1 space-y-7 overflow-y-auto px-3 py-6"
            >
                {navigation.map((group) => (
                    <div key={group.label}>
                        <h2 className="mb-2 px-3 text-[10px] font-semibold tracking-[0.12em] text-[#91a4bd]">
                            {group.label}
                        </h2>

                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        end={item.end}
                                        className={navItemClass}
                                    >
                                        {({ isActive }) => (
                                            <>
                                                {isActive && (
                                                    <span className="absolute inset-y-2 left-0 w-0.75 rounded-r-full bg-[#60a5fa]" />
                                                )}

                                                <Icon
                                                    size={18}
                                                    strokeWidth={1.8}
                                                    className={
                                                        isActive
                                                            ? "text-[#60a5fa]"
                                                            : "text-[#c3d0df] group-hover:text-white"
                                                    }
                                                />

                                                <span>{item.name}</span>
                                            </>
                                        )}
                                    </NavLink>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            {/* Bottom navigation */}
            <div className="space-y-1 border-t border-[#34445a] p-3">
                <NavLink to="/dashboard/settings" className={navItemClass}>
                    {({ isActive }) => (
                        <>
                            <Settings
                                size={18}
                                strokeWidth={1.8}
                                className={
                                    isActive
                                        ? "text-[#60a5fa]"
                                        : "text-[#c3d0df] group-hover:text-white"
                                }
                            />
                            <span>Settings</span>
                        </>
                    )}
                </NavLink>

                <a
                    href="/help"
                    className="group flex h-10 items-center gap-3 rounded-md px-3 text-[13px] font-medium text-[#c3d0df] transition-colors duration-150 hover:bg-[#22344b] hover:text-white"
                >
                    <CircleHelp
                        size={18}
                        strokeWidth={1.8}
                        className="text-[#c3d0df] group-hover:text-white"
                    />
                    <span>Help & Support</span>
                </a>
            </div>
        </aside>
    );
}
