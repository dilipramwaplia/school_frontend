import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import ProtectedRoute from "./ProtectedRoute";
import { ROLES } from "../utils/roles";
// import AdminSubscriptionPage from "../modules/admin/subscription/AdminSubscriptionPage";

// 🔥 Lazy imports
const Login = lazy(() => import("../pages/Login"));
const NotFound = lazy(() => import("../components/common/NotFound"));
const AdminLayout = lazy(() => import("../layouts/AdminLayout"));
const StudentLayout = lazy(() => import("../layouts/StudentLayout"));
const SuperAdminLayout = lazy(() => import("../layouts/SuperAdminLayout"));

// Super Admin Modules
const SchoolsPage = lazy(() => import("../modules/superAdmin/schools/SchoolPage"));
const RolesPage = lazy(() => import("../modules/superAdmin/roles/RolesPage"));
const PageLoader = lazy(() => import("../components/common/PageLoader"));
// Admin Modules
const SubjectPage = lazy(() => import("../modules/admin/subjects/SubjectPage"));
const AdminStaff = lazy(() => import("../modules/admin/staff/AdminStaff"));
const HolidaysPage = lazy(() => import("../modules/admin/holidays/HolidaysPage"));
const AdminStudents = lazy(() => import("../modules/admin/students/AdminStudents"));
const FeesReport = lazy(() => import("../modules/admin/reports/fees/FeesReport"));
const FeesDetails = lazy(() => import("../modules/admin/reports/fees/FeesDetails"));
const AttendanceReport = lazy(() => import("../modules/admin/reports/attendance/AttendanceReport"));
const AttendanceDetail = lazy(() => import("../modules/admin/reports/attendance/AttendanceDetail"));
const AdminSubscriptionPage = lazy(() => import("../modules/admin/subscription/AdminSubscriptionPage"));
const PayRollDetails = lazy(() => import("../modules/admin/payroll/PayRollDetails"));
const PayRollList = lazy(() => import("../modules/admin/payroll/PayRollList"));
const SchoolSetting = lazy(() => import("../modules/admin/school-setting/SchoolSetting"));
const AdminProfile = lazy(() => import("../modules/admin/profile/AdminProfile"));
const Holidays = lazy(() => import("../modules/admin/staff/Holidays"));

// Staff Modules
const AssignmentsPage = lazy(() => import("../modules/staff/assignments/AssignmentPage"));
const TeacherTimeTable = lazy(() => import("../modules/staff/TeacherTimeTable"));
const StudentAttendancePage = lazy(() => import("../modules/staff/attendance/AttendancePage"));
const TeacherProfile = lazy(() => import("../modules/staff/teachers/TeacherProifle"));
const AssignmentSubmission = lazy(() => import("../modules/staff/assignments/AssignmentSubmission"));
const TeacherAttendanceRecords = lazy(() => import("../modules/staff/TeacherAttendanceRecords"));
const StudentMarksByStaffPage = lazy(() => import("../modules/staff/StudentMarksByStaffPage"));
const GiveExamMarkorUpload = lazy(() => import("../modules/staff/GiveExamMarkorUpload"));
const AssignmentReportPage = lazy(() => import("../modules/staff/assignments/AssignmentReportPage"));

// Student Modules
const StudentHolidays = lazy(() => import("../modules/student/holidays/StudentHolidays"));
const StudentTimetable = lazy(() => import("../modules/student/timetable/StudentTimetable"));
const StdExamAndResults = lazy(() => import("../modules/student/exams/StdExamAndResults"));

// Parent Modules
const ParentChildrenAttendance = lazy(() => import("../modules/parent/children/ParentChildrenAttendance"));
const ParentProfile = lazy(() => import("../modules/parent/profile/ParentProfile"));
const ParentPayments = lazy(() => import("../modules/parent/payments/ParentPayments"));
const ParentAssignments = lazy(() => import("../modules/parent/assignments/ParentAssignments"));
const ExamAndResultsParentPage = lazy(() => import("../modules/parent/results/ExamAndResultsParentPage"));

// Common Components


//staff imports
const StaffDashboard = lazy(
  () => import("../modules/staff/dashboard/StaffDashboard"),
);
const ParentLayout = lazy(() => import("../layouts/ParentLayout"));

const StaffLayout = lazy(() => import("../layouts/StaffLayout"));
const StaffTeachers = lazy(
  () => import("../modules/staff/teachers/StaffTeachers"),
);
const StaffStudents = lazy(
  () => import("../modules/staff/students/StaffStudents"),
);
const StaffParents = lazy(
  () => import("../modules/staff/parents/StaffParents"),
);

const Addteacher = lazy(
  () => import("../modules/admin/teachers/addteacher/Addteacher"),
);
const Subscription = lazy(
  () => import("../modules/superAdmin/subscription/Subscription"),
);
const AdminPage = lazy(() => import("../modules/superAdmin/admins/AdminPage"));
const AcademicSessions = lazy(
  () => import("../modules/admin/academic-sessions/AcademicSessions"),
);
const Sections = lazy(() => import("../modules/admin/sections/Sections"));
const Classes = lazy(() => import("../modules/admin/classes/Classes"));
const Fees = lazy(() => import("../modules/admin/fees/Fees"));
const Timetable = lazy(() => import("../modules/admin/timetable/Timetable"));

const ExamRoutes = lazy(() => import("../modules/admin/exams/Exams"));
const ClassSubjects = lazy(
  () => import("../modules/admin/classes/ClassSubjects"),
);
const Exams = lazy(() => import("../modules/admin/exams/Exams"));
const ExamSubjects = lazy(() => import("../modules/admin/exams/ExamSubjects"));
const ExamMarks = lazy(() => import("../modules/admin/exams/ExamMarks"));
const ExamResults = lazy(() => import("../modules/admin/exams/ExamResults"));

const ParentDashboard = lazy(
  () => import("../modules/parent/dashboard/ParentDashboard"),
);
const AdminDashboard = lazy(
  () => import("../modules/admin/dashboard/Dashboard"),
);
const StudentDashboard = lazy(
  () => import("../modules/student/dashboard/Dashboard"),
);
const StudentExamTimetable = lazy(() => import("../modules/student/exams/ExamTimetable"));
const StudentProfile = lazy(() => import("../modules/student/profile/Profile"));

const StudentSubjects = lazy(() => import("../modules/student/subjects/Subjects"));
const StudentAssignments = lazy(() => import("../modules/student/assignments/Assignments"));

const SuperAdminDashboard = lazy(
  () => import("../modules/superAdmin/dashboard/SuperAdminDashboard"),
);

const token = localStorage.getItem("token");
const role = localStorage.getItem("role");

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Login />} />

          {/* 👑 Super Admin */}
          <Route
            path="/super-admin"
            element={
              <ProtectedRoute allowedRoles={[ROLES.SUPER_ADMIN]}>
                <SuperAdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<SuperAdminDashboard />} />
            {/* <Route path="teachers/add" element={<Addteacher />} /> */}
            <Route path="schools" element={<SchoolsPage />} />
            <Route path="subscriptions" element={<Subscription />} />
            <Route path="roles" element={<RolesPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* 🧑‍💼 Admin */}
          <Route
            path="/school-admin"
            element={
              <ProtectedRoute allowedRoles={[ROLES.SCHOOL_ADMIN]}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path='active-plans' element={<AdminSubscriptionPage />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="teachers/add" element={<Addteacher />} />
            <Route path="academic-sessions" element={<AcademicSessions />} />
            <Route path="classes" element={<Classes />} />
            <Route path="classes/:id/subjects" element={<ClassSubjects />} />
            <Route path="exams" element={<ExamRoutes />} />
            <Route path="holidays" element={<HolidaysPage />} />
            <Route path="exams" element={<Exams />} />
            <Route path="exams/:id/subjects" element={<ExamSubjects />} />
            <Route path="exams/:id/marks" element={<ExamMarks />} />
            <Route path="exams/:id/results" element={<ExamResults />} />
            <Route path="sections" element={<Sections />} />
            <Route path="fees" element={<Fees />} />
            <Route path="timetable" element={<Timetable />} />
            <Route path="students" element={<AdminStudents />} />
            <Route path="subjects" element={<SubjectPage />} />

            <Route path="reports/fee" element={<FeesReport />} />
            <Route path="fees/:id/details" element={<FeesDetails />} />

            <Route path="reports/attendance" element={<AttendanceReport />} />
            <Route path="reports/attendance/:id" element={<AttendanceDetail />} />
            <Route path="payroll" element={<PayRollList />} />
            <Route path="payroll/:id" element={<PayRollDetails />} />
            <Route path="settings" element={<SchoolSetting />} />


            <Route path="profile" element={<AdminProfile />} />

            <Route path="*" element={<NotFound />} />

            <Route path="staff" element={<AdminStaff />} />
          </Route>

          <Route
            path="/student"
            element={
              <ProtectedRoute allowedRoles={[ROLES.STUDENT]}>
                <StudentLayout />
              </ProtectedRoute>
            }
          >
            <Route path="holidays" element={<StudentHolidays />} />
            <Route path="timetable" element={<StudentTimetable />} />

            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="*" element={<NotFound />} />
            <Route path="subjects" element={<StudentSubjects />} />
            <Route path="assignments" element={<StudentAssignments />} />
            <Route path="exam-timetable" element={<StudentExamTimetable />} />
            <Route path="exam-results" element={<StdExamAndResults />} />
            <Route path="profile" element={<StudentProfile />} />


          </Route>

          <Route
            path="/parent"
            element={
              <ProtectedRoute allowedRoles={[ROLES.PARENT]}>
                <ParentLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<ParentDashboard />} />
            <Route path="children" element={<ParentChildrenAttendance />} />
            <Route path="payments" element={<ParentPayments />} />
            <Route path="profile" element={<ParentProfile />} />
            <Route path="exam-results" element={<ExamAndResultsParentPage />} />
            <Route path="assignments" element={<ParentAssignments />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* staff */}
          <Route path="/staff" element={<StaffLayout />}>
            <Route path="dashboard" element={<StaffDashboard />} />
            <Route path="teachers" element={<StaffTeachers />} />
            <Route path="students" element={<StaffStudents />} />
            <Route path="holidays" element={<Holidays />} />
            <Route path="timetable" element={<TeacherTimeTable />} />
            <Route path="attendance" element={<StudentAttendancePage />} />
            <Route path="assignments" element={<AssignmentsPage />} />
            <Route path="assignments/:id/submissions" element={<AssignmentSubmission />} />
            <Route path="attendance-records" element={<TeacherAttendanceRecords />} />
            {/* /staff/assignments/${id}/report */}
            <Route path="assignments/:id/report" element={<AssignmentReportPage />} />
            <Route path="exams" element={<StudentMarksByStaffPage />} />
            <Route path='exams/marks' element={<GiveExamMarkorUpload />} />
            <Route path="profile" element={<TeacherProfile />} />
            <Route path="parents" element={<StaffParents />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRoutes;
