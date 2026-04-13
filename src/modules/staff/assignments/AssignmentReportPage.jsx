import React, { useState } from 'react';
import { getAssignmentsReportQuery } from '../../../hooks/useQueryMutations';
import { useNavigate, useParams } from 'react-router-dom';
import {
    FileText, Download, MessageSquare, Star, CheckCircle, Clock,
    AlertCircle, Eye, User, BookOpen, Calendar, Filter, Search,
    ArrowLeft
} from 'lucide-react';
import DataTable from '../../../components/common/ReusableTable';

const SubmissionStatus = {
    PENDING: "Pending",
    SUBMITTED: "Submitted",
    CHECKED: "Checked",
    LATE: "Late"
};

const StatusBadge = ({ status }) => {
    const config = {
        [SubmissionStatus.PENDING]: { color: "warning", icon: Clock, label: "Pending", bg: "bg-warning/10", text: "text-warning" },
        [SubmissionStatus.SUBMITTED]: { color: "info", icon: CheckCircle, label: "Submitted", bg: "bg-info/10", text: "text-info" },
        [SubmissionStatus.CHECKED]: { color: "success", icon: Star, label: "Checked", bg: "bg-success/10", text: "text-success" },
        [SubmissionStatus.LATE]: { color: "error", icon: AlertCircle, label: "Late", bg: "bg-error/10", text: "text-error" }
    };

    const { bg, text, icon: Icon, label } = config[status] || config[SubmissionStatus.PENDING];

    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${bg} ${text}`}>
            <Icon size={12} />
            {label}
        </span>
    );
};

const AssignmentReportPage = () => {
    const { id } = useParams();
    const { data: response, isLoading, refetch } = getAssignmentsReportQuery(id);
    const [searchTerm, setSearchTerm] = useState("");
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const navigate = useNavigate()
    // Extract data from response
    const submissions = response?.data || [];

    // Get unique assignment info (all submissions have same assignment)
    const assignmentInfo = submissions[0]?.assignment || null;

    // Filter submissions based on search
    const filteredSubmissions = submissions.filter(submission => {
        const searchLower = searchTerm.toLowerCase();
        return (
            submission.student?.name?.toLowerCase().includes(searchLower) ||
            submission.submission?.status?.toLowerCase().includes(searchLower) ||
            submission.submission?.reviewStatus?.toLowerCase().includes(searchLower)
        );
    });

    // Calculate statistics
    const stats = {
        total: submissions.length,
        submitted: submissions.filter(s => s.submission?.status === SubmissionStatus.SUBMITTED).length,
        pending: submissions.filter(s => s.submission?.status === SubmissionStatus.PENDING).length,
        checked: submissions.filter(s => s.submission?.reviewStatus === SubmissionStatus.CHECKED).length,
        late: submissions.filter(s => s.submission?.status === SubmissionStatus.LATE).length,
    };

    // Columns for DataTable
    const COLUMNS = [
        {
            key: "index",
            label: "Sr. No",
            sortable: false,
            width: "70px",
            render: (_, row, idx) => (page - 1) * limit + idx + 1,
        },
        {
            key: "student",
            label: "Student Name",
            sortable: true,
            render: (_, row) => (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <User size={14} className="text-primary" />
                    </div>
                    <div>
                        <p className="font-medium text-text-heading text-sm">
                            {row.student?.name || "N/A"}
                        </p>
                        <p className="text-xs text-text-secondary">
                            ID: {row.student?._id?.slice(-6) || "N/A"}
                        </p>
                    </div>
                </div>
            )
        },
        {
            key: "submittedAt",
            label: "Submitted On",
            sortable: true,
            width: "180px",
            render: (_, row) => (
                row.submission?.submittedAt ? (
                    <div className="flex items-center gap-1.5">
                        <Calendar size={12} className="text-text-secondary" />
                        <span className="text-sm text-text-primary">
                            {new Date(row.submission.submittedAt).toLocaleString()}
                        </span>
                    </div>
                ) : (
                    <span className="text-text-secondary text-sm">—</span>
                )
            )
        },
        {
            key: "attachment",
            label: "Attachment",
            sortable: false,
            width: "100px",
            render: (_, row) => (
                row.submission?.files?.length > 0 ? (
                    <a
                        href={row.submission.files[0].secure_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-primary hover:text-primary/80 text-sm"
                    >
                        <FileText size={14} />
                        View
                        <Download size={12} />
                    </a>
                ) : (
                    <span className="text-text-secondary text-xs">No file</span>
                )
            )
        },
        {
            key: "status",
            label: "Status",
            sortable: true,
            width: "120px",
            render: (_, row) => <StatusBadge status={row.submission?.status} />
        },
        {
            key: "reviewStatus",
            label: "Review",
            sortable: true,
            width: "120px",
            render: (_, row) => <StatusBadge status={row.submission?.reviewStatus} />
        },
        {
            key: "feedback",
            label: "Feedback",
            sortable: false,
            render: (_, row) => (
                row.submission?.feedback ? (
                    <div className="max-w-xs">
                        <p className="text-sm text-text-secondary line-clamp-2">{row.submission.feedback}</p>
                    </div>
                ) : (
                    <span className="text-text-secondary text-sm">No feedback</span>
                )
            )
        }
    ];

    if (isLoading) {
        return (
            <div className="min-h-screen bg-surface-page flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-2 border-primary border-t-transparent mx-auto"></div>
                    <p className="text-text-secondary mt-4 font-medium">Loading submissions...</p>
                </div>
            </div>
        );
    }

    if (!submissions.length) {
        return (
            <div className="min-h-screen bg-surface-page px-4 py-8">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-surface-card rounded-2xl border border-border p-16 text-center">
                        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-surface-page flex items-center justify-center">
                            <FileText className="w-10 h-10 text-text-secondary opacity-40" />
                        </div>
                        <p className="text-text-secondary font-medium">No submissions found</p>
                        <p className="text-xs text-text-secondary mt-1">No students have submitted this assignment yet</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-surface-page px-4 py-8">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Assignment Header */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 px-4 py-2 text-text-secondary hover:text-primary transition-colors group"
                >
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium">Go Back</span>
                </button>
                {assignmentInfo && (
                    <div className="bg-surface-page rounded-2xl p-6 border border-primary/20">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <h1 className="text-2xl font-bold text-text-heading">{assignmentInfo.title}</h1>
                                <div className="flex flex-wrap gap-4 mt-2">
                                    <div className="flex items-center gap-1.5">
                                        <BookOpen size={14} className="text-text-secondary" />
                                        <span className="text-sm text-text-secondary">
                                            Subject: {assignmentInfo.subject?.name}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Calendar size={14} className="text-text-secondary" />
                                        <span className="text-sm text-text-secondary">
                                            Due: {new Date(assignmentInfo.dueDate).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <User size={14} className="text-text-secondary" />
                                        <span className="text-sm text-text-secondary">
                                            Class {assignmentInfo.class?.name} - Section {assignmentInfo.section?.name}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => refetch()}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-card border border-border text-text-secondary hover:bg-primary/10 hover:text-primary transition-all"
                            >
                                <RefreshCw size={14} />
                                Refresh
                            </button>
                        </div>
                    </div>
                )}

                {/* Statistics Cards */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <StatCard label="Total Students" value={stats.total} color="primary" icon={User} />
                    <StatCard label="Submitted" value={stats.submitted} color="info" icon={CheckCircle} />
                    <StatCard label="Pending" value={stats.pending} color="warning" icon={Clock} />
                    <StatCard label="Checked" value={stats.checked} color="success" icon={Star} />
                    <StatCard label="Late" value={stats.late} color="error" icon={AlertCircle} />
                </div>

                {/* Submissions Table */}
                <DataTable
                    title="Student Submissions"
                    subtitle="Review and provide feedback on student assignments"
                    columns={COLUMNS}
                    data={filteredSubmissions}
                    loading={isLoading}
                    rowKey={(row) => row.student?._id || row.submission?._id}
                    emptyMessage="No submissions found"
                    searchPlaceholder="Search by student name or status..."
                    defaultPageSize={limit}
                    pageSizeOptions={[5, 10, 20, 50]}
                    serverMode={false}
                    page={page}
                    total={filteredSubmissions.length}
                    onSearch={(val) => {
                        setSearchTerm(val);
                        setPage(1);
                    }}
                    onPageChange={setPage}
                    onPageSizeChange={(val) => {
                        setLimit(val);
                        setPage(1);
                    }}
                />

                {/* Export Button */}
                <div className="flex justify-end">
                    <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-all text-sm font-medium">
                        <Download size={14} />
                        Export Report
                    </button>
                </div>
            </div>
        </div>
    );
};

// Stat Card Component
function StatCard({ label, value, color, icon: Icon }) {
    const colors = {
        primary: "bg-primary/5 text-primary border-primary/20",
        success: "bg-success/5 text-success border-success/20",
        error: "bg-error/5 text-error border-error/20",
        warning: "bg-warning/5 text-warning border-warning/20",
        info: "bg-info/5 text-info border-info/20"
    };

    return (
        <div className={`flex items-center justify-between p-4 rounded-xl border ${colors[color]} bg-surface-card`}>
            <div>
                <p className="text-xs text-text-secondary">{label}</p>
                <p className="text-2xl font-bold mt-1">{value}</p>
            </div>
            {Icon && <Icon size={20} className="opacity-60" />}
        </div>
    );
}

// Refresh Icon Component
function RefreshCw({ size, className }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M23 4v6h-6" />
            <path d="M1 20v-6h6" />
            <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
        </svg>
    );
}

export default AssignmentReportPage;