import React, { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Briefcase,
  DollarSign,
  Calendar,
  TrendingUp,
  TrendingDown,
  Eye,
  MoreVertical,
  ChevronRight,
  CreditCard,
  UserCheck,
  UserX,
  Award,
  BookOpen,
  Bell,
  Search,
  Settings,
  Clock,
  BookMarked,
  Target,
  Zap,
  Activity,
  BarChart3,
  PieChart,
  LineChart,
  LogOut,
  HelpCircle,
  Filter,
  Download,
  RefreshCw,
  School,
  MapPin,
  Phone,
  Mail,
  TrendingUp as TrendingUpIcon,
  Users as UsersIcon,
  Calendar as CalendarIcon,
  CheckCircle,
  AlertCircle,
  Info,
  Loader,
  XCircle
} from 'lucide-react';
import { adminDashboardQuery } from '../../../hooks/useQueryMutations';
import DateRangePicker from '../../../components/common/DateRangePicker';

const AdminDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('year');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [dateRange, setDateRange] = useState({
    startDate: null,
    endDate: null
  });
  const [selectedAcademicSession, setSelectedAcademicSession] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Generate academic session options (current year and 2 years before)
  const getAcademicSessionOptions = () => {
    const currentYear = new Date().getFullYear();
    const sessions = [];

    for (let i = 0; i <= 2; i++) {
      const year = currentYear - i;
      sessions.push({
        value: `${year}-${year + 1}`,
        label: `${year}-${year + 1}`
      });
    }

    return sessions;
  };

  const academicSessionOptions = getAcademicSessionOptions();

  // Format date to DD-MM-YYYY
  const formatDateForAPI = (date) => {
    if (!date) return undefined;
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  };

  // API Query
  const { data: dashboardData, isLoading, isError, refetch } = adminDashboardQuery({
    range: selectedPeriod === 'custom' ? 'custom' : selectedPeriod,
    startDate: dateRange.startDate ? formatDateForAPI(dateRange.startDate) : undefined,
    endDate: dateRange.endDate ? formatDateForAPI(dateRange.endDate) : undefined,
    academicSessionId: selectedAcademicSession || undefined
  });

  // Chart refs
  const attendanceChartRef = useRef(null);
  const teacherAttendanceChartRef = useRef(null);
  const enrollmentChartRef = useRef(null);
  const studentDistributionChartRef = useRef(null);
  const teacherSubjectChartRef = useRef(null);
  const classDistributionChartRef = useRef(null);

  const attendanceChartInstance = useRef(null);
  const teacherAttendanceChartInstance = useRef(null);
  const enrollmentChartInstance = useRef(null);
  const studentDistributionChartInstance = useRef(null);
  const teacherSubjectChartInstance = useRef(null);
  const classDistributionChartInstance = useRef(null);

  // Extract data from API response
  const apiData = dashboardData?.data || {};
  const summary = apiData.summary || {};
  const attendance = apiData.attendance || { kpi: {}, chart: { labels: [], data: [] } };
  const teacherAttendance = apiData.teacherAttendance || { kpi: {}, chart: { labels: [], data: [] } };
  const enrollment = apiData.enrollment || { kpi: {}, chart: { labels: [], data: [] } };
  const studentDistribution = apiData.studentDistribution || { byClass: [], bySection: [], byGender: [] };
  const teacherDistribution = apiData.teacherDistribution || { byDesignation: [], bySubject: [] };
  const recentActivities = apiData.recentActivities || [];

  // Format numbers with Indian number system
  const formatIndianNumber = (num) => {
    if (!num) return '0';
    let numStr = num.toString();
    let lastThree = numStr.substring(numStr.length - 3);
    let otherNumbers = numStr.substring(0, numStr.length - 3);
    if (otherNumbers !== '') {
      lastThree = ',' + lastThree;
    }
    let result = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
    return result;
  };

  // Get valid class data (filter out null values)
  const validClassData = (studentDistribution.byClass || []).filter(c => c._id && c.name);

  // Handle period change
  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
    if (period !== 'custom') {
      setDateRange({ startDate: null, endDate: null });
    }
  };

  // Handle date range change
  const handleDateRangeChange = (range) => {
    setDateRange(range);
    if (range.startDate && range.endDate) {
      setSelectedPeriod('custom');
    }
  };

  // Clear date range
  const clearDateRange = () => {
    setDateRange({ startDate: null, endDate: null });
    setSelectedPeriod('year');
  };

  // Handle academic session change
  const handleAcademicSessionChange = (session) => {
    setSelectedAcademicSession(session);
  };

  // Clear academic session
  const clearAcademicSession = () => {
    setSelectedAcademicSession('');
  };

  // Charts Initialization
  useEffect(() => {
    if (!dashboardData) return;

    // Attendance Overview Chart (Student)
    if (attendanceChartRef.current && attendance.chart?.labels?.length) {
      if (attendanceChartInstance.current) {
        attendanceChartInstance.current.destroy();
      }
      attendanceChartInstance.current = new Chart(attendanceChartRef.current, {
        type: 'line',
        data: {
          labels: attendance.chart.labels,
          datasets: [
            {
              label: 'Student Attendance Rate (%)',
              data: attendance.chart.data,
              borderColor: '#2563EB',
              backgroundColor: 'rgba(37, 99, 235, 0.1)',
              fill: true,
              tension: 0.4,
              pointBackgroundColor: '#2563EB',
              pointBorderColor: '#FFFFFF',
              pointBorderWidth: 2,
              pointRadius: 4,
              pointHoverRadius: 6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top', labels: { usePointStyle: true, boxWidth: 8, font: { family: "'Inter', sans-serif" } } },
            tooltip: {
              backgroundColor: '#111827',
              titleColor: '#FFFFFF',
              bodyColor: '#D7D3D4',
              callbacks: {
                label: (context) => `${context.dataset.label}: ${context.parsed.y}%`,
              },
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 100,
              grid: { color: '#E5E7EB' },
              ticks: { callback: (value) => `${value}%`, font: { family: "'Inter', sans-serif" } },
            },
            x: {
              grid: { display: false },
              ticks: { font: { family: "'Inter', sans-serif" } },
            },
          },
        },
      });
    }

    // Teacher Attendance Chart
    if (teacherAttendanceChartRef.current && teacherAttendance.chart?.labels?.length) {
      if (teacherAttendanceChartInstance.current) {
        teacherAttendanceChartInstance.current.destroy();
      }
      teacherAttendanceChartInstance.current = new Chart(teacherAttendanceChartRef.current, {
        type: 'bar',
        data: {
          labels: teacherAttendance.chart.labels,
          datasets: [
            {
              label: 'Teacher Attendance Rate (%)',
              data: teacherAttendance.chart.data,
              backgroundColor: '#F59E0B',
              borderRadius: 8,
              barPercentage: 0.6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top', labels: { usePointStyle: true, boxWidth: 8, font: { family: "'Inter', sans-serif" } } },
            tooltip: {
              backgroundColor: '#111827',
              titleColor: '#FFFFFF',
              bodyColor: '#D7D3D4',
              callbacks: {
                label: (context) => `${context.dataset.label}: ${context.parsed.y}%`,
              },
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 100,
              grid: { color: '#E5E7EB' },
              ticks: { callback: (value) => `${value}%`, font: { family: "'Inter', sans-serif" } },
            },
            x: {
              grid: { display: false },
              ticks: { font: { family: "'Inter', sans-serif" } },
            },
          },
        },
      });
    }

    // Enrollment Trend Chart
    if (enrollmentChartRef.current && enrollment.chart?.labels?.length) {
      if (enrollmentChartInstance.current) {
        enrollmentChartInstance.current.destroy();
      }
      enrollmentChartInstance.current = new Chart(enrollmentChartRef.current, {
        type: 'line',
        data: {
          labels: enrollment.chart.labels,
          datasets: [
            {
              label: 'New Enrollments',
              data: enrollment.chart.data,
              borderColor: '#16A34A',
              backgroundColor: 'rgba(22, 163, 74, 0.1)',
              fill: true,
              tension: 0.4,
              pointBackgroundColor: '#16A34A',
              pointBorderColor: '#FFFFFF',
              pointBorderWidth: 2,
              pointRadius: 4,
              pointHoverRadius: 6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top', labels: { usePointStyle: true, boxWidth: 8, font: { family: "'Inter', sans-serif" } } },
            tooltip: {
              backgroundColor: '#111827',
              titleColor: '#FFFFFF',
              bodyColor: '#D7D3D4',
              callbacks: {
                label: (context) => `${context.dataset.label}: ${context.parsed.y}`,
              },
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              grid: { color: '#E5E7EB' },
              ticks: { font: { family: "'Inter', sans-serif" } },
            },
            x: {
              grid: { display: false },
              ticks: { font: { family: "'Inter', sans-serif" } },
            },
          },
        },
      });
    }

    // Student Distribution Pie Chart (Gender)
    if (studentDistributionChartRef.current && studentDistribution.byGender?.length) {
      if (studentDistributionChartInstance.current) {
        studentDistributionChartInstance.current.destroy();
      }
      const genderData = studentDistribution.byGender || [];
      studentDistributionChartInstance.current = new Chart(studentDistributionChartRef.current, {
        type: 'doughnut',
        data: {
          labels: genderData.map(g => g.gender === 'male' ? 'Boys' : 'Girls'),
          datasets: [
            {
              data: genderData.map(g => g.count),
              backgroundColor: ['#2563EB', '#EC4899'],
              borderWidth: 0,
              cutout: '65%',
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8, font: { family: "'Inter', sans-serif" } } },
            tooltip: {
              backgroundColor: '#111827',
              titleColor: '#FFFFFF',
              bodyColor: '#D7D3D4',
              callbacks: {
                label: (context) => `${context.label}: ${context.parsed} students`,
              },
            },
          },
        },
      });
    }

    // Teacher Subject Distribution Chart
    if (teacherSubjectChartRef.current && teacherDistribution.bySubject?.length) {
      if (teacherSubjectChartInstance.current) {
        teacherSubjectChartInstance.current.destroy();
      }
      const subjectData = teacherDistribution.bySubject.filter(s => s.name);
      teacherSubjectChartInstance.current = new Chart(teacherSubjectChartRef.current, {
        type: 'bar',
        data: {
          labels: subjectData.map(s => s.name),
          datasets: [
            {
              label: 'Number of Teachers',
              data: subjectData.map(s => s.count),
              backgroundColor: '#F59E0B',
              borderRadius: 8,
              barPercentage: 0.6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#111827',
              titleColor: '#FFFFFF',
              bodyColor: '#D7D3D4',
              callbacks: {
                label: (context) => `${context.parsed.y} teachers`,
              },
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              grid: { color: '#E5E7EB' },
              ticks: { font: { family: "'Inter', sans-serif" } },
            },
            x: {
              grid: { display: false },
              ticks: { font: { family: "'Inter', sans-serif" } },
            },
          },
        },
      });
    }

    // Class Distribution Chart
    if (classDistributionChartRef.current && validClassData.length) {
      if (classDistributionChartInstance.current) {
        classDistributionChartInstance.current.destroy();
      }
      classDistributionChartInstance.current = new Chart(classDistributionChartRef.current, {
        type: 'bar',
        data: {
          labels: validClassData.map(c => `Class ${c.name}`),
          datasets: [
            {
              label: 'Number of Students',
              data: validClassData.map(c => c.count),
              backgroundColor: '#2563EB',
              borderRadius: 8,
              barPercentage: 0.6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#111827',
              titleColor: '#FFFFFF',
              bodyColor: '#D7D3D4',
              callbacks: {
                label: (context) => `${context.parsed.y} students`,
              },
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              grid: { color: '#E5E7EB' },
              ticks: { font: { family: "'Inter', sans-serif" } },
            },
            x: {
              grid: { display: false },
              ticks: { font: { family: "'Inter', sans-serif" } },
            },
          },
        },
      });
    }

    // Cleanup
    return () => {
      if (attendanceChartInstance.current) attendanceChartInstance.current.destroy();
      if (teacherAttendanceChartInstance.current) teacherAttendanceChartInstance.current.destroy();
      if (enrollmentChartInstance.current) enrollmentChartInstance.current.destroy();
      if (studentDistributionChartInstance.current) studentDistributionChartInstance.current.destroy();
      if (teacherSubjectChartInstance.current) teacherSubjectChartInstance.current.destroy();
      if (classDistributionChartInstance.current) classDistributionChartInstance.current.destroy();
    };
  }, [dashboardData, attendance, teacherAttendance, enrollment, studentDistribution, teacherDistribution, validClassData]);

  // Stat Card Component
  const StatCard = ({ title, value, icon: Icon, color, trend, subtitle }) => (
    <div className="bg-surface-card rounded-2xl p-6 shadow-sm border border-border hover:shadow-md transition-all duration-300 group">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-2">{title}</p>
          <h3 className="text-3xl font-black text-text-primary">{value}</h3>
          {subtitle && <p className="text-xs text-text-secondary mt-2">{subtitle}</p>}
          {trend && (
            <div className="flex items-center gap-1 mt-3">
              {trend.isUp ? (
                <TrendingUp className="w-3 h-3 text-success" />
              ) : (
                <TrendingDown className="w-3 h-3 text-error" />
              )}
              <span className={`text-xs font-bold ${trend.isUp ? 'text-success' : 'text-error'}`}>
                {trend.value}
              </span>
              <span className="text-xs text-text-secondary">vs previous period</span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-2xl bg-surface-page flex items-center justify-center group-hover:scale-110 transition-transform`}>
          <Icon className={`w-6 h-6 text-primary`} />
        </div>
      </div>
    </div>
  );

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface-page flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
          <p className="text-text-secondary font-medium">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-page">
      {/* Header */}
      <div className="bg-surface-header border-b border-border mx-6 rounded-2xl sticky top-0 z-10">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-black text-text-heading tracking-tight">ADMIN DASHBOARD</h1>
              <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mt-1">
                Comprehensive Analytics & Insights
              </p>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              {/* Academic Session Selector */}
              <div className="relative">
                {/* <select
                  value={selectedAcademicSession}
                  onChange={(e) => handleAcademicSessionChange(e.target.value)}
                  className="h-[42px] px-4 pr-10 border rounded-xl bg-surface-card border-border text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer"
                >
                  <option value="">All Academic Sessions</option>
                  {academicSessionOptions.map((session) => (
                    <option key={session.value} value={session.value}>
                      {session.label}
                    </option>
                  ))}
                </select> */}
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary pointer-events-none" />
                {selectedAcademicSession && (
                  <button
                    onClick={clearAcademicSession}
                    className="absolute -top-2 -right-2 p-0.5 bg-error text-white rounded-full hover:bg-error/80 transition-colors"
                  >
                    <XCircle className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Period Filter */}
              <div className="flex items-center gap-2 bg-surface-page rounded-2xl p-1">
                {['week', 'month', 'year', 'custom'].map((period) => (
                  <button
                    key={period}
                    onClick={() => handlePeriodChange(period)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${selectedPeriod === period
                      ? 'bg-primary text-white shadow-md'
                      : 'text-text-secondary hover:bg-surface-page/50'
                      }`}
                  >
                    {period === 'custom' ? 'Range' : period}
                  </button>
                ))}
              </div>

              {/* Date Range Picker - Only show when custom is selected */}
              {selectedPeriod === 'custom' && (
                <div className="relative">
                  <DateRangePicker
                    value={dateRange}
                    onChange={handleDateRangeChange}
                  />
                  {(dateRange.startDate || dateRange.endDate) && (
                    <button
                      onClick={clearDateRange}
                      className="absolute -top-2 -right-2 p-1 bg-error text-white rounded-full hover:bg-error/80 transition-colors"
                    >
                      <XCircle className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}

              {/* Refresh Button */}
              <button
                onClick={() => refetch()}
                className="p-2 rounded-xl bg-surface-page hover:bg-surface-page/50 transition-colors"
              >
                <RefreshCw className="w-4 h-4 text-text-secondary" />
              </button>
            </div>
          </div>

          {/* Active Filters Display */}
          <div className="mt-3 flex items-center gap-3 flex-wrap">
            {selectedAcademicSession && (
              <div className="flex items-center gap-2 text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-full">
                <Calendar className="w-3 h-3" />
                <span>Session: {selectedAcademicSession}</span>
              </div>
            )}
            {selectedPeriod === 'custom' && dateRange.startDate && dateRange.endDate && (
              <div className="flex items-center gap-2 text-xs bg-info/10 text-info px-3 py-1.5 rounded-full">
                <Calendar className="w-3 h-3" />
                <span>
                  {formatDateForAPI(dateRange.startDate)} - {formatDateForAPI(dateRange.endDate)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 max-w-[1600px] mx-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Students"
            value={formatIndianNumber(summary.totalStudents || 0)}
            icon={GraduationCap}
            color="primary"
            subtitle={`${formatIndianNumber(summary.totalEnrollments || 0)} new enrollments`}
          />
          <StatCard
            title="Total Teachers"
            value={formatIndianNumber(summary.totalTeachers || 0)}
            icon={Briefcase}
            color="secondary"
            subtitle="Teaching Staff"
          />
          <StatCard
            title="Total Parents"
            value={formatIndianNumber(summary.totalParents || 0)}
            icon={Users}
            color="success"
            subtitle="Registered Parents"
          />
          <StatCard
            title="Avg Attendance"
            value={`${summary.averageAttendance || 0}%`}
            icon={UserCheck}
            color="info"
            subtitle="Overall attendance rate"
          />
        </div>

        {/* Secondary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-5 text-white">
            <div className="flex items-center justify-between mb-3">
              <School className="w-8 h-8 opacity-80" />
              <span className="text-2xl font-black">{formatIndianNumber(summary.totalStaff || 0)}</span>
            </div>
            <p className="text-white/80 text-xs font-bold uppercase tracking-wider">Total Staff</p>
          </div>

          <div className="bg-gradient-to-br from-success to-success/80 rounded-2xl p-5 text-white">
            <div className="flex items-center justify-between mb-3">
              <Target className="w-8 h-8 opacity-80" />
              <span className="text-2xl font-black">{formatIndianNumber(summary.totalEnrollments || 0)}</span>
            </div>
            <p className="text-white/80 text-xs font-bold uppercase tracking-wider">Total Enrollments</p>
          </div>

          <div className="bg-gradient-to-br from-info to-info/80 rounded-2xl p-5 text-white">
            <div className="flex items-center justify-between mb-3">
              <UserCheck className="w-8 h-8 opacity-80" />
              <span className="text-2xl font-black">{attendance.kpi?.attendanceRate || 0}%</span>
            </div>
            <p className="text-white/80 text-xs font-bold uppercase tracking-wider">Student Attendance</p>
          </div>

          <div className="bg-gradient-to-br from-secondary to-secondary/80 rounded-2xl p-5 text-white">
            <div className="flex items-center justify-between mb-3">
              <Clock className="w-8 h-8 opacity-80" />
              <span className="text-2xl font-black">{teacherAttendance.kpi?.attendanceRate || 0}%</span>
            </div>
            <p className="text-white/80 text-xs font-bold uppercase tracking-wider">Teacher Attendance</p>
          </div>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Student Attendance Chart */}
          <div className="bg-surface-card rounded-3xl p-6 shadow-sm border border-border">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-black text-text-heading">Student Attendance Trend</h3>
                <p className="text-xs text-text-secondary font-medium mt-1">
                  {selectedPeriod === 'custom' && dateRange.startDate && dateRange.endDate
                    ? `${formatDateForAPI(dateRange.startDate)} - ${formatDateForAPI(dateRange.endDate)}`
                    : `${selectedPeriod}ly attendance overview`}
                </p>
              </div>
              <div className="px-3 py-1 bg-success/10 rounded-xl">
                <span className="text-xs font-bold text-success">{attendance.kpi?.attendanceRate || 0}% Rate</span>
              </div>
            </div>
            <div className="h-80">
              <canvas ref={attendanceChartRef}></canvas>
            </div>
          </div>

          {/* Teacher Attendance Chart */}
          <div className="bg-surface-card rounded-3xl p-6 shadow-sm border border-border">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-black text-text-heading">Teacher Attendance Trend</h3>
                <p className="text-xs text-text-secondary font-medium mt-1">
                  {selectedPeriod === 'custom' && dateRange.startDate && dateRange.endDate
                    ? `${formatDateForAPI(dateRange.startDate)} - ${formatDateForAPI(dateRange.endDate)}`
                    : `${selectedPeriod}ly teacher attendance`}
                </p>
              </div>
              <div className="px-3 py-1 bg-secondary/10 rounded-xl">
                <span className="text-xs font-bold text-secondary">{teacherAttendance.kpi?.attendanceRate || 0}% Rate</span>
              </div>
            </div>
            <div className="h-80">
              <canvas ref={teacherAttendanceChartRef}></canvas>
            </div>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Enrollment Trend */}
          <div className="lg:col-span-2 bg-surface-card rounded-3xl p-6 shadow-sm border border-border">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-black text-text-heading">Enrollment Trend</h3>
                <p className="text-xs text-text-secondary font-medium mt-1">New enrollments over time</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black text-text-primary">{formatIndianNumber(enrollment.kpi?.totalEnrollments || 0)}</span>
                <span className="text-xs text-text-secondary">Total</span>
              </div>
            </div>
            <div className="h-80">
              <canvas ref={enrollmentChartRef}></canvas>
            </div>
          </div>

          {/* Student Distribution - Gender */}
          <div className="bg-surface-card rounded-3xl p-6 shadow-sm border border-border">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-black text-text-heading">Student Demographics</h3>
                <p className="text-xs text-text-secondary font-medium mt-1">Gender distribution</p>
              </div>
            </div>
            <div className="h-64">
              <canvas ref={studentDistributionChartRef}></canvas>
            </div>
            <div className="mt-6 pt-6 border-t border-border">
              <div className="grid grid-cols-2 gap-4">
                {studentDistribution.byGender?.map((gender, idx) => (
                  <div key={idx} className="text-center">
                    <p className="text-2xl font-black text-text-primary">{formatIndianNumber(gender.count)}</p>
                    <p className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                      {gender.gender === 'male' ? 'Boys' : 'Girls'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Teacher Subject Distribution */}
          <div className="bg-surface-card rounded-3xl p-6 shadow-sm border border-border">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-black text-text-heading">Teachers by Subject</h3>
                <p className="text-xs text-text-secondary font-medium mt-1">Subject-wise teacher distribution</p>
              </div>
            </div>
            <div className="h-80">
              <canvas ref={teacherSubjectChartRef}></canvas>
            </div>
          </div>

          {/* Class Distribution */}
          <div className="bg-surface-card rounded-3xl p-6 shadow-sm border border-border">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-black text-text-heading">Students by Class</h3>
                <p className="text-xs text-text-secondary font-medium mt-1">Class-wise student distribution</p>
              </div>
            </div>
            {validClassData.length > 0 ? (
              <div className="h-80">
                <canvas ref={classDistributionChartRef}></canvas>
              </div>
            ) : (
              <div className="h-80 flex items-center justify-center">
                <div className="text-center">
                  <Info className="w-12 h-12 text-text-secondary mx-auto mb-3" />
                  <p className="text-text-secondary">No class data available</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-surface-card rounded-3xl p-6 shadow-sm border border-border">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-black text-text-heading">Recent Activities</h3>
              <p className="text-xs text-text-secondary font-medium mt-1">Latest updates from your school</p>
            </div>
            <Activity className="w-5 h-5 text-text-secondary" />
          </div>

          {recentActivities.length > 0 ? (
            <div className="divide-y divide-border">
              {recentActivities.map((activity, idx) => (
                <div key={activity._id || idx} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl ${activity.type === 'attendance' ? 'bg-info/10' :
                      activity.type === 'enrollment' ? 'bg-success/10' :
                        'bg-primary/10'
                      } flex items-center justify-center flex-shrink-0`}>
                      {activity.type === 'attendance' ? (
                        <UserCheck className="w-5 h-5 text-info" />
                      ) : activity.type === 'enrollment' ? (
                        <GraduationCap className="w-5 h-5 text-success" />
                      ) : (
                        <Activity className="w-5 h-5 text-primary" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text-primary capitalize">{activity.type}</p>
                      {activity.description && (
                        <p className="text-sm text-text-secondary mt-0.5">{activity.description}</p>
                      )}
                      <p className="text-xs text-text-secondary mt-1">{activity.timeAgo || 'Recently'}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Info className="w-12 h-12 text-text-secondary mx-auto mb-3" />
              <p className="text-text-secondary">No recent activities</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;