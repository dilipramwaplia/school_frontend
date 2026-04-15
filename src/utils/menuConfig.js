import {
    LayoutDashboard,
    School,
    CreditCard,
    BarChart3,
    Bell,
    Users,
    GraduationCap,
    BookOpen,
    CalendarCheck,
    ClipboardList,
    Receipt,
    ShieldCheck,
    Database,
    UserCircle,
    Clock,
    Wallet,
    BookMarked,
    Layers,
    FileBadge,
    CalendarDays,
    Briefcase,
    FileBarChart,
    Banknote,
    FolderOpen,
    Calendar,
} from "lucide-react";

import { ROLES } from "./roles";


export const MENU_CONFIG = {


    [ROLES.SUPER_ADMIN]: [
        // main
        { id: "sa-dashboard", name: "Dashboard", path: "dashboard", icon: LayoutDashboard, section: "main" },
        { id: "sa-schools", name: "Schools", path: "schools", icon: School, section: "main" },
        { id: "sa-subscriptions", name: "Subscriptions", path: "subscriptions", icon: CreditCard, section: "main" },

        // management
        { id: "sa-roles", name: "Roles & Perms", path: "roles", icon: ShieldCheck, section: "management" },


    ],

    // ── SCHOOL ADMIN ────────────────────────────────────────────────────────────

    [ROLES.SCHOOL_ADMIN]: [
        // main

        { id: "admin-dashboard", name: "Dashboard", path: "dashboard", icon: LayoutDashboard, section: "main" },
        { id: "academic-sessions", name: "Sessions", path: "academic-sessions", icon: Clock, section: "main" },
        { id: "admin-classes", name: "Classes", path: "classes", icon: Layers, section: "main" },
        { id: "admin-sections", name: "Sections", path: "sections", icon: Layers, section: "main" },
        { id: "admin-subjects", name: "Subjects", path: "subjects", icon: BookOpen, section: "main" },

        { id: "admin-timetable", name: "Timetable", path: "timetable", icon: CalendarDays, section: "main" },
        { id: "admin-students", name: "Students", path: "students", icon: GraduationCap, section: "academic" },
        { id: "admin-staff", name: "Staff", path: "staff", icon: Briefcase, section: "academic" },
        { id: "admin-exams", name: "Exams", path: "exams", icon: ClipboardList, section: "academic" },

        // finance
        { id: "admin-fees", name: "Fee Structure", path: "fees", icon: Banknote, section: "finance" },
        { id: "admin-payroll", name: "Payroll", path: "payroll", icon: Wallet, section: "finance" },


        // settings
        { id: "admin-holidays", name: "Holidays", path: "holidays", icon: Calendar, section: "settings" },
        {
            id: "admin-reports",
            name: "Reports",
            path: "reports",
            icon: FileBarChart,
            section: "settings",

            // 👇 ADD THIS
            children: [
                {
                    id: "exam-reports",
                    name: "Exam Reports",
                    path: "reports/exams",
                    icon: ClipboardList,
                },
                {
                    id: "fees-reports",
                    name: "Fees Reports",
                    path: "reports/fee",
                    icon: Banknote,
                },
                {
                    id: "attendance-reports",
                    name: "Attendance Reports",
                    path: "reports/attendance",
                    icon: CalendarCheck,
                }
            ]
        },
        { id: 'sa-active-plans', name: 'Active Plans', path: 'active-plans', icon: Database, section: 'system' },


    ],

    // ── STAFF / TEACHER ─────────────────────────────────────────────────────────

    [ROLES.STAFF]: [
        // main
        { id: "staff-dashboard", name: "Dashboard", path: "dashboard", icon: LayoutDashboard, section: "main" },
        { id: "staff-assignments", name: "Assignments", path: "assignments", icon: BookMarked, section: "main", badge: 1 },

        // // academic
        { id: "student-attendance", name: "Student Attendance", path: "attendance", icon: CalendarCheck, section: "academic" },
        { id: "staff-marks", name: "Marks & Exams", path: "exams", icon: BarChart3, section: "academic" },
        { id: "staff-timetable", name: "Timetable", path: "timetable", icon: ClipboardList, section: "academic" },
        { id: "staff-holidays", name: "Holidays", path: "holidays", icon: Calendar, section: "academic" },


    ],

    // ── STUDENT ─────────────────────────────────────────────────────────────────

    [ROLES.STUDENT]: [
        // main
        { id: "stu-dashboard", name: "Dashboard", path: "dashboard", icon: LayoutDashboard, section: "main" },
        { id: "stu-schedule", name: "Time Table", path: "timetable", icon: CalendarDays, section: "main" },

        // academic
        { id: "stu-subjects", name: "Subjects", path: "subjects", icon: BookOpen, section: "academic" },
        { id: "stu-assignments", name: "Assignments", path: "assignments", icon: BookMarked, section: "academic", badge: 2 },
        { id: "stu-holidays", name: "Holidays", path: "holidays", icon: FolderOpen, section: "academic" },
        // exam-timetable
        { id: "stu-exams", name: "Exams & Results", path: "exam-results", icon: BarChart3, section: "academic" },
        // { id: "stu-notices", name: "Notice Board", path: "notices", icon: Bell, section: "personal", badge: 1 },
        { id: "stu-profile", name: "My Profile", path: "profile", icon: UserCircle, section: "personal" },
    ],

    // ── PARENT ──────────────────────────────────────────────────────────────────

    [ROLES.PARENT]: [
        // main
        { id: "par-dashboard", name: "Dashboard", path: "dashboard", icon: LayoutDashboard, section: "main" },
        { id: "par-children", name: "My Children", path: "children", icon: Users, section: "main" },
        { id: "par-attendance", name: "Assignments", path: "assignments", icon: BookMarked, section: "main" },

        // academic
        { id: "par-exam", name: "Exam and Results", path: "exam-results", icon: FileBadge, section: "academic" },


        // personal
        { id: "par-fees", name: "Fees & Payments", path: "payments", icon: Receipt, section: "personal" },
        { id: "stu-profile", name: "My Profile", path: "profile", icon: UserCircle, section: "personal" },

    ],
};
