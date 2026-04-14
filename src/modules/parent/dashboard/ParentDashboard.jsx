// ParentDashboard.jsx
import React, { useState, useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";
Chart.register(...registerables);
import { parentDashboardMutation } from "../../../hooks/useQueryMutations";

// ─── PRIMITIVES ───────────────────────────────────────────────────────────────

function Card({ children, className = "", style = {} }) {
    return (
        <div
            className={`bg-surface-card border border-border rounded-2xl p-6 animate-fadeUp shadow-sm ${className}`}
            style={style}
        >
            {children}
        </div>
    );
}

function CardHeader({ title, action }) {
    return (
        <div className="flex items-center justify-between mb-5">
            <h3 className="font-['Syne'] text-[15px] font-semibold tracking-[-0.2px] text-text-heading">
                {title}
            </h3>
            {action && (
                <span className="text-xs text-primary cursor-pointer font-medium hover:underline">
                    {action}
                </span>
            )}
        </div>
    );
}

function LegendDot({ color }) {
    const map = {
        primary: "bg-primary",
        secondary: "bg-secondary",
        success: "bg-success",
        warning: "bg-warning",
        error: "bg-error",
        info: "bg-info",
    };
    return (
        <span className={`w-[10px] h-[10px] rounded-full flex-shrink-0 inline-block ${map[color] ?? "bg-primary"}`} />
    );
}

function StatusPill({ label, style }) {
    const map = {
        present: "bg-success/10 text-success",
        absent: "bg-error/10 text-error",
        leave: "bg-primary/10 text-primary",
        pass: "bg-success/10 text-success",
        fail: "bg-error/10 text-error",
        pending: "bg-warning/10 text-warning",
        "in-progress": "bg-warning/10 text-warning",
        paid: "bg-success/10 text-success",
        partial: "bg-warning/10 text-warning",
        active: "bg-success/10 text-success",
        na: "bg-primary/10 text-primary",
    };
    const normalizedStyle = style?.toLowerCase() || style;
    return (
        <span className={`inline-flex px-[10px] py-[3px] rounded-full text-[11px] font-medium ${map[normalizedStyle] ?? style}`}>
            {label}
        </span>
    );
}

function InfoChip({ icon, label, value, variant = "light" }) {
    if (!value) return null;
    
    if (variant === "dark") {
        return (
            <div
                className="flex items-center gap-[10px] px-4 py-[10px] rounded-xl border"
                style={{ backgroundColor: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.15)" }}
            >
                <span className="text-[15px] flex-shrink-0">{icon}</span>
                <div className="min-w-0">
                    <div
                        className="text-[10px] uppercase tracking-[0.6px] font-semibold"
                        style={{ color: "rgba(255,255,255,0.5)" }}
                    >
                        {label}
                    </div>
                    <div className="text-[13px] font-semibold text-white truncate mt-[1px]">{value}</div>
                </div>
            </div>
        );
    }
    
    return (
        <div className="flex items-center gap-2 text-[13px]">
            <span className="text-lg">{icon}</span>
            <div>
                <div className="text-[10px] text-text-secondary uppercase tracking-[0.5px]">{label}</div>
                <div className="text-[14px] font-semibold text-text-primary">{value}</div>
            </div>
        </div>
    );
}

// ─── CHART COLOR MAP ──────────────────────────────────────────────────────────
const getChartColors = () => {
    const s = getComputedStyle(document.documentElement);
    return {
        primary: s.getPropertyValue("--color-primary").trim() || "#2563EB",
        secondary: s.getPropertyValue("--color-secondary").trim() || "#F59E0B",
        success: s.getPropertyValue("--color-success").trim() || "#16A34A",
        warning: s.getPropertyValue("--color-warning").trim() || "#F59E0B",
        error: s.getPropertyValue("--color-error").trim() || "#DC2626",
        info: s.getPropertyValue("--color-info").trim() || "#0284C7",
    };
};

function useChart(ref, buildConfig, deps = []) {
    useEffect(() => {
        if (!ref.current) return;
        const chart = new Chart(ref.current, buildConfig(getChartColors()));
        return () => chart.destroy();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);
}

// ─── CHARTS ───────────────────────────────────────────────────────────────────

function AttendanceDonut({ present = 0, absent = 0, late = 0, halfDay = 0, total = 0 }) {
    const ref = useRef(null);
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0;
    
    useChart(ref, (c) => ({
        type: "doughnut",
        data: {
            labels: ["Present", "Absent", "Late", "Half Day"],
            datasets: [{
                data: [present, absent, late, halfDay],
                backgroundColor: [c.success, c.error, c.warning, c.info],
                borderColor: "var(--color-surface-card)",
                borderWidth: 2,
                hoverOffset: 6,
            }],
        },
        options: {
            cutout: "72%",
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: "rgba(0,0,0,0.8)",
                    padding: 10,
                    titleFont: { size: 12, weight: "600" },
                    bodyFont: { size: 11 },
                    callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.raw} day(s)` },
                },
            },
            animation: { animateRotate: true, duration: 900 },
        },
    }), [present, absent, late, halfDay]);
    
    return (
        <div className="relative w-[180px] h-[180px] flex items-center justify-center flex-shrink-0">
            <canvas ref={ref} width={180} height={180} />
            <div className="absolute text-center pointer-events-none">
                <div className="font-['Syne'] text-[28px] font-bold text-success">{percentage}%</div>
                <div className="text-[11px] text-text-secondary mt-[2px]">Present</div>
            </div>
        </div>
    );
}

function MarksRadarChart({ subjects = [], marks = [] }) {
    const ref = useRef(null);
    useChart(ref, (c) => ({
        type: "radar",
        data: {
            labels: subjects,
            datasets: [{
                label: "Marks Obtained",
                data: marks,
                backgroundColor: `${c.primary}22`,
                borderColor: c.primary,
                borderWidth: 2,
                pointBackgroundColor: c.primary,
                pointRadius: 5,
                pointHoverRadius: 7,
            }],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: "rgba(0,0,0,0.8)",
                    padding: 10,
                    titleFont: { size: 12, weight: "600" },
                    bodyFont: { size: 11 },
                },
            },
            scales: {
                r: {
                    min: 0, max: 100,
                    ticks: { stepSize: 25, font: { size: 10 }, color: "var(--color-text-secondary)", backdropColor: "transparent" },
                    grid: { color: "var(--color-border)" },
                    pointLabels: { font: { size: 12, weight: "500" }, color: "var(--color-text-secondary)" },
                },
            },
            animation: { duration: 900 },
        },
    }), [subjects, marks]);
    
    return <div className="relative h-[240px]"><canvas ref={ref} /></div>;
}

// ─── STUDENT SELECTION TABS ───────────────────────────────────────────────────

function StudentTabs({ children, selectedChild, onSelectChild }) {
    return (
        <div className="mb-6">
            <div className="flex gap-3 border-b border-border">
                {children.map((child, index) => (
                    <button
                        key={child.childUserId}
                        onClick={() => onSelectChild(index)}
                        className={`px-6 py-3 font-['Syne'] text-[14px] font-semibold transition-all relative
                            ${selectedChild === index 
                                ? 'text-primary' 
                                : 'text-text-secondary hover:text-text-primary'
                            }`}
                    >
                        {child.student.name}
                        {selectedChild === index && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
}

// ─── PARENT HERO BANNER ───────────────────────────────────────────────────────

function ParentHero({ parent, childrenCount, failedChildrenCount }) {
    const initials = parent?.fatherName
        ? parent.fatherName.split(' ').map(n => n[0]).join('').toUpperCase()
        : "PR";

    return (
        <div
            className="relative overflow-hidden rounded-2xl mb-6 animate-fadeUp"
            style={{
                background: "linear-gradient(135deg, var(--color-primary) 0%, color-mix(in srgb, var(--color-primary) 80%, #000) 45%, var(--color-info) 100%)",
                animationDelay: "0.05s",
            }}
        >
            <div className="absolute -top-12 -right-12 w-60 h-60 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.07)" }} />
            <div className="absolute top-8 right-36 w-24 h-24 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.05)" }} />
            <div className="absolute -bottom-10 left-1/3 w-44 h-44 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.04)" }} />

            <div className="relative z-10 p-7">
                <div className="flex items-start gap-5 mb-6">
                    <div className="relative flex-shrink-0">
                        <div
                            className="w-[76px] h-[76px] rounded-2xl flex items-center justify-center font-['Syne'] text-[28px] font-bold text-white"
                            style={{ backgroundColor: "rgba(255,255,255,0.18)", border: "2px solid rgba(255,255,255,0.25)" }}
                        >
                            {initials}
                        </div>
                        <div
                            className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 flex items-center justify-center"
                            style={{ backgroundColor: "var(--color-success)", borderColor: "rgba(255,255,255,0.4)" }}
                        >
                            <div className="w-2 h-2 rounded-full bg-surface-page" />
                        </div>
                    </div>

                    <div className="flex-1 min-w-0 pt-1">
                        <div className="flex items-center gap-3 flex-wrap mb-[6px]">
                            <h2 className="font-['Syne'] text-[24px] font-bold text-white tracking-[-0.4px] leading-none">
                                {parent?.fatherName || 'Parent'}
                            </h2>
                            <span className="text-[11px] font-semibold px-[10px] py-[3px] rounded-full"
                                style={{ backgroundColor: "rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.95)" }}>
                                Parent Dashboard
                            </span>
                        </div>
                        <div className="flex items-center gap-3 flex-wrap">
                            {parent?.motherName && (
                                <span className="text-[13px]" style={{ color: "rgba(255,255,255,0.65)" }}>
                                    Mother: <span className="text-white font-medium">{parent.motherName}</span>
                                </span>
                            )}
                            {parent?.guardianName && parent.guardianName !== parent.fatherName && (
                                <span className="text-[13px]" style={{ color: "rgba(255,255,255,0.65)" }}>
                                    Guardian: <span className="text-white font-medium">{parent.guardianName}</span>
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="flex-shrink-0 pt-1">
                        <div
                            className="flex flex-col items-center px-5 py-3 rounded-xl"
                            style={{ backgroundColor: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)" }}
                        >
                            <span className="text-[10px] uppercase tracking-[0.6px] font-semibold"
                                style={{ color: "rgba(255,255,255,0.5)" }}>Children</span>
                            <span className="font-['Syne'] text-[18px] font-bold text-white mt-[2px]">{childrenCount}</span>
                            <span className="text-[11px] mt-[2px]" style={{ color: "rgba(255,255,255,0.6)" }}>
                                {failedChildrenCount > 0 ? `${failedChildrenCount} Need Attention` : 'All Good'}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-4 gap-3 mb-5">
                    <InfoChip icon="📞" label="Phone" value={parent?.phone} variant="dark" />
                    <InfoChip icon="✉️" label="Email" value={parent?.email} variant="dark" />
                    <InfoChip icon="💼" label="Occupation" value={parent?.occupation || 'Not Specified'} variant="dark" />
                    <InfoChip icon="📍" label="Address" value={parent?.address || 'Not Specified'} variant="dark" />
                </div>
            </div>
        </div>
    );
}

// ─── STUDENT PROFILE CARD (Mini) ──────────────────────────────────────────────

function StudentProfileCard({ student, academic, summary }) {
    const calculateAge = (dob) => {
        if (!dob) return null;
        const birthDate = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
        return age;
    };

    const age = calculateAge(student?.dob);
    const formattedDob = student?.dob ? new Date(student.dob).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric'
    }) : '—';

    return (
        <Card className="mb-5">
            <div className="flex items-start gap-5">
                <div className="relative flex-shrink-0">
                    <div className="w-[60px] h-[60px] rounded-xl bg-primary/10 flex items-center justify-center font-['Syne'] text-[22px] font-bold text-primary">
                        {student?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'ST'}
                    </div>
                </div>
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="font-['Syne'] text-[18px] font-bold text-text-heading">{student?.name}</h3>
                        <StatusPill label="Active" style="active" />
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        <InfoChip icon="🎓" label="Class" value={`Class ${academic?.class?.name || '—'}`} />
                        <InfoChip icon="📐" label="Section" value={`Section ${academic?.section?.name || '—'}`} />
                        <InfoChip icon="🆔" label="Roll No" value={academic?.rollNumber || '—'} />
                        <InfoChip icon="📅" label="DOB" value={formattedDob} />
                    </div>
                </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border grid grid-cols-4 gap-4">
                <div className="text-center">
                    <div className="text-[20px] font-bold text-primary">{summary?.totalSubjects || 0}</div>
                    <div className="text-[10px] text-text-secondary uppercase">Subjects</div>
                </div>
                <div className="text-center">
                    <div className="text-[20px] font-bold text-success">{summary?.attendancePercentage || 0}%</div>
                    <div className="text-[10px] text-text-secondary uppercase">Attendance</div>
                </div>
                <div className="text-center">
                    <div className="text-[20px] font-bold text-warning">{summary?.pendingAssignments || 0}</div>
                    <div className="text-[10px] text-text-secondary uppercase">Pending Work</div>
                </div>
                <div className="text-center">
                    <div className="text-[20px] font-bold text-info">{summary?.averageExamPercentage || 0}%</div>
                    <div className="text-[10px] text-text-secondary uppercase">Avg. Score</div>
                </div>
            </div>
        </Card>
    );
}

// ─── ATTENDANCE CARD ──────────────────────────────────────────────────────────

function AttendanceCard({ attendanceData }) {
    const summary = attendanceData?.summary || {
        present: 0, absent: 0, late: 0, halfDay: 0, totalRecords: 0
    };
    const recent = attendanceData?.recent || [];
    
    return (
        <Card>
            <CardHeader title="Attendance Overview" action="Full Log" />
            <div className="flex gap-6 items-center">
                <AttendanceDonut 
                    present={summary.present}
                    absent={summary.absent}
                    late={summary.late}
                    halfDay={summary.halfDay}
                    total={summary.totalRecords}
                />
                <div className="flex-1">
                    <div className="flex flex-col gap-[10px]">
                        {[
                            ["success", "Present", `${summary.present} / ${summary.totalRecords}`],
                            ["error", "Absent", `${summary.absent} / ${summary.totalRecords}`],
                            ["warning", "Late", `${summary.late} / ${summary.totalRecords}`],
                            ["info", "Half Day", `${summary.halfDay} / ${summary.totalRecords}`],
                        ].map(([c, l, v]) => (
                            <div key={l} className="flex items-center gap-2 text-[13px] text-text-secondary">
                                <LegendDot color={c} />{l}
                                <span className="ml-auto font-medium text-text-primary">{v}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-5 pt-4 border-t border-border">
                        <div className="text-xs text-text-secondary mb-[10px]">Recent Activity</div>
                        <div className="flex flex-col gap-[7px]">
                            {recent.slice(0, 3).map((a) => (
                                <div key={a.date} className="flex justify-between text-xs items-center">
                                    <span className="text-text-secondary">
                                        {new Date(a.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </span>
                                    <StatusPill label={a.status} style={a.status} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    );
}

// ─── MARKS RADAR CARD ─────────────────────────────────────────────────────────

function MarksRadarCard({ examData }) {
    if (!examData?.latest?.subjects) {
        return (
            <Card>
                <div className="flex items-center justify-between mb-5">
                    <h3 className="font-['Syne'] text-[15px] font-semibold tracking-[-0.2px] text-text-heading">
                        Performance Overview
                    </h3>
                </div>
                <div className="text-center py-12 text-text-secondary">No exam data available</div>
            </Card>
        );
    }

    const subjectsWithMarks = examData.latest.subjects.filter(s => s.marksObtained !== null);
    const subjects = subjectsWithMarks.map(s => s.subjectName);
    const marks = subjectsWithMarks.map(s => s.marksObtained);
    const maxMarks = subjectsWithMarks.map(s => s.maxMarks);
    const percentages = marks.map((m, idx) => Math.round((m / maxMarks[idx]) * 100));
    
    const avg = marks.length > 0 ? Math.round(marks.reduce((a, b) => a + b, 0) / marks.length) : 0;
    const maxMark = marks.length > 0 ? Math.max(...marks) : 0;
    const minMark = marks.length > 0 ? Math.min(...marks) : 0;
    const highestSubject = marks.length > 0 ? subjects[marks.indexOf(maxMark)] : '';
    const lowestSubject = marks.length > 0 ? subjects[marks.indexOf(minMark)] : '';
    const examName = examData.latest.examName || "Latest Exam";
    
    return (
        <Card>
            <div className="flex items-center justify-between mb-5">
                <h3 className="font-['Syne'] text-[15px] font-semibold tracking-[-0.2px] text-text-heading">
                    {examName} — Performance
                </h3>
            </div>
            {subjects.length === 0 ? (
                <div className="text-center py-12 text-text-secondary">No marks available yet</div>
            ) : (
                <>
                    <MarksRadarChart subjects={subjects} marks={percentages} />
                    <div className="mt-4 grid grid-cols-3 gap-2">
                        <div className="bg-surface-page border border-border rounded-[10px] p-3 text-center">
                            <div className="font-['Syne'] text-[18px] font-bold text-success">{maxMark}</div>
                            <div className="text-[10px] text-text-secondary mt-[2px] uppercase">Highest</div>
                            <div className="text-[10px] text-text-secondary">{highestSubject}</div>
                        </div>
                        <div className="bg-surface-page border border-border rounded-[10px] p-3 text-center">
                            <div className="font-['Syne'] text-[18px] font-bold text-error">{minMark}</div>
                            <div className="text-[10px] text-text-secondary mt-[2px] uppercase">Lowest</div>
                            <div className="text-[10px] text-text-secondary">{lowestSubject}</div>
                        </div>
                        <div className="bg-surface-page border border-border rounded-[10px] p-3 text-center">
                            <div className="font-['Syne'] text-[18px] font-bold text-primary">{avg}</div>
                            <div className="text-[10px] text-text-secondary mt-[2px] uppercase">Average</div>
                            <div className="text-[10px] text-text-secondary">Overall</div>
                        </div>
                    </div>
                </>
            )}
        </Card>
    );
}

// ─── MARKS BREAKDOWN CARD ─────────────────────────────────────────────────────

function MarksBreakdownCard({ examData }) {
    if (!examData?.latest?.subjects) {
        return (
            <Card>
                <CardHeader title="Subject-wise Marks" action="Download Marksheet" />
                <div className="text-center py-8 text-text-secondary">No exam data available</div>
            </Card>
        );
    }

    const subjects = examData.latest.subjects;
    const totalObtained = examData.latest.totalObtained || 0;
    const totalMax = examData.latest.totalMax || 0;
    const overallPercentage = examData.latest.percentage || 0;
    const examName = examData.latest.examName || "Latest Exam";
    
    const getScoreColor = (percentage) => {
        if (percentage >= 75) return "var(--color-success)";
        if (percentage >= 50) return "var(--color-primary)";
        if (percentage >= 35) return "var(--color-warning)";
        return "var(--color-error)";
    };
    
    const subjectIcons = {
        "English": "📖", "Hindi": "📚", "Mathematics": "📐", "Math": "📐",
        "Science": "🔬", "Sanskrit": "🕉️", "Social Science": "🌍", "Social Studies": "🌍"
    };
    
    return (
        <Card>
            <CardHeader title={`${examName} — Subject-wise Marks`} action="Download Marksheet" />
            <div className="flex flex-col gap-3 mb-5">
                {subjects.map((subject) => {
                    const marks = subject.marksObtained;
                    const maxMarks = subject.maxMarks;
                    const passMarks = subject.passMarks;
                    const hasMarks = marks !== null;
                    const percentage = hasMarks ? Math.round((marks / maxMarks) * 100) : 0;
                    const isPassed = hasMarks ? marks >= passMarks : null;
                    const scoreColor = hasMarks ? getScoreColor(percentage) : "var(--color-text-secondary)";
                    const icon = subjectIcons[subject.subjectName] || "📘";
                    
                    return (
                        <div key={subject.subjectId} className="px-4 py-3 bg-surface-page border border-border rounded-xl">
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                    <span className="text-lg">{icon}</span>
                                    <div>
                                        <div className="text-[13px] font-medium text-text-primary">{subject.subjectName}</div>
                                        <div className="text-[10px] text-text-secondary">Pass: {passMarks} | Max: {maxMarks}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-['Syne'] text-[20px] font-bold" style={{ color: scoreColor }}>
                                        {hasMarks ? marks : "—"}
                                    </div>
                                    {hasMarks && <StatusPill label={isPassed ? "Pass" : "Fail"} style={isPassed ? "pass" : "fail"} />}
                                    {!hasMarks && <StatusPill label="Not Available" style="na" />}
                                </div>
                            </div>
                            {hasMarks && (
                                <>
                                    <div className="h-[5px] bg-surface-card rounded-full overflow-hidden">
                                        <div className="h-full rounded-full transition-all duration-1000" style={{
                                            width: `${percentage}%`,
                                            background: `linear-gradient(90deg, ${scoreColor}, var(--color-primary))`
                                        }} />
                                    </div>
                                    <div className="flex justify-between text-[10px] text-text-secondary mt-1">
                                        <span>{percentage}% score</span>
                                        <span>Obtained: {marks}/{maxMarks}</span>
                                    </div>
                                </>
                            )}
                        </div>
                    );
                })}
            </div>
            <div className="rounded-xl p-4 text-center border" style={{
                background: "linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 8%, transparent), color-mix(in srgb, var(--color-success) 8%, transparent))"
            }}>
                <div className="text-xs text-text-secondary mb-1">Overall Result — {examName}</div>
                <div className="font-['Syne'] text-[26px] font-bold" style={{ color: getScoreColor(overallPercentage) }}>
                    {overallPercentage}%
                </div>
                <div className="text-xs text-text-secondary mt-1">Total: {totalObtained}/{totalMax}</div>
                <div className="mt-2">
                    <StatusPill label={overallPercentage >= 35 ? "Pass" : "Fail"} style={overallPercentage >= 35 ? "pass" : "fail"} />
                </div>
            </div>
        </Card>
    );
}

// ─── SCHEDULE CARD ────────────────────────────────────────────────────────────

function ScheduleCard({ todayClasses }) {
    const classes = todayClasses?.classes || [];
    
    const formatTime = (time) => {
        if (!time) return '';
        const [hours, minutes] = time.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const hour12 = hour % 12 || 12;
        return `${hour12}:${minutes} ${ampm}`;
    };
    
    const dotColors = ['primary', 'secondary', 'success', 'warning', 'info', 'error'];
    
    return (
        <Card>
            <CardHeader title={`Today's Schedule (${todayClasses?.dayLabel || 'Today'})`} action="Full Timetable" />
            <div className="flex flex-col gap-[10px]">
                {classes.length === 0 ? (
                    <div className="text-center py-8 text-text-secondary">No classes scheduled for today</div>
                ) : (
                    classes.map((cls, idx) => (
                        <div key={`${cls.subject?.id}-${cls.period?.order}`}
                            className="flex items-center gap-[14px] px-[14px] py-3 bg-surface-page rounded-[10px] border border-border">
                            <span className="text-xs text-text-secondary font-medium min-w-[60px]">
                                {formatTime(cls.period?.startTime)}
                            </span>
                            <LegendDot color={dotColors[idx % dotColors.length]} />
                            <div className="flex-1">
                                <div className="text-[13px] font-medium text-text-primary">{cls.subject?.name}</div>
                                <div className="text-[11px] text-text-secondary">{cls.teacher?.name}</div>
                            </div>
                            <span className="text-[11px] text-text-secondary bg-surface-card px-2 py-[3px] rounded-full border border-border">
                                {cls.period?.name}
                            </span>
                        </div>
                    ))
                )}
            </div>
        </Card>
    );
}

// ─── ASSIGNMENT CARD ──────────────────────────────────────────────────────────

function AssignmentCard({ assignmentsData, summary }) {
    const upcoming = assignmentsData?.upcoming || [];
    
    return (
        <Card>
            <CardHeader title="Pending Assignments" action="View All" />
            <div className="text-xs text-text-secondary mb-3 uppercase tracking-[0.5px] font-medium">
                Due Soon ({summary?.pendingAssignments || 0})
            </div>
            {upcoming.length === 0 ? (
                <div className="text-center py-4 text-text-secondary">No pending assignments</div>
            ) : (
                upcoming.slice(0, 3).map((assignment) => (
                    <div key={assignment.id} className="pb-3 border-b border-border flex gap-3 items-start mb-3 last:border-0">
                        <div className="w-[34px] h-[34px] rounded-lg bg-primary/10 flex items-center justify-center text-base flex-shrink-0">📝</div>
                        <div className="flex-1">
                            <div className="text-[13px] font-medium text-text-primary">{assignment.title}</div>
                            <div className="text-[11px] text-text-secondary mt-[3px]">{assignment.subject?.name}</div>
                            <div className="text-[11px] text-warning font-medium mt-[2px]">
                                Due: {new Date(assignment.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </div>
                        </div>
                        <StatusPill label={assignment.status} style={assignment.status} />
                    </div>
                ))
            )}
        </Card>
    );
}

// ─── LOADING & ERROR STATES ───────────────────────────────────────────────────

function LoadingSkeleton() {
    return (
        <div className="text-text-primary font-['DM_Sans'] px-8 py-8 min-h-screen bg-surface-page">
            <div className="animate-pulse">
                <div className="h-64 bg-surface-card rounded-2xl mb-6" />
                <div className="h-32 bg-surface-card rounded-2xl mb-5" />
                <div className="grid grid-cols-2 gap-5 mb-5">
                    <div className="h-80 bg-surface-card rounded-2xl" />
                    <div className="h-80 bg-surface-card rounded-2xl" />
                </div>
            </div>
        </div>
    );
}

// ─── ROOT PARENT DASHBOARD ────────────────────────────────────────────────────

export default function ParentDashboard() {
    const { data, isLoading, isError, error } = parentDashboardMutation();
    const [selectedChildIndex, setSelectedChildIndex] = useState(0);
    
    if (isLoading) {
        return <LoadingSkeleton />;
    }
    
    if (isError) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-surface-page">
                <div className="text-center">
                    <div className="text-error text-lg mb-2">Failed to load dashboard</div>
                    <div className="text-text-secondary">{error?.message || 'Please try again later'}</div>
                </div>
            </div>
        );
    }
    
    const dashboardData = data?.data;
    const parent = dashboardData?.parent;
    const children = dashboardData?.children || [];
    const childrenCount = dashboardData?.childrenCount || 0;
    const failedChildrenCount = dashboardData?.failedChildrenCount || 0;
    
    if (children.length === 0) {
        return (
            <div className="text-text-primary font-['DM_Sans'] px-8 py-8 min-h-screen bg-surface-page">
                <ParentHero parent={parent} childrenCount={childrenCount} failedChildrenCount={failedChildrenCount} />
                <div className="text-center py-12 bg-surface-card rounded-2xl border border-border">
                    <div className="text-6xl mb-4">👨‍👩‍👧</div>
                    <h3 className="text-lg font-semibold text-text-heading mb-2">No Children Linked</h3>
                    <p className="text-text-secondary">No students are currently linked to your account.</p>
                </div>
            </div>
        );
    }
    
    const selectedChild = children[selectedChildIndex];
    const childData = selectedChild;
    
    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(16px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeUp { animation: fadeUp 0.5s ease both; }
            `}</style>

            <div className="text-text-primary font-['DM_Sans'] px-8 py-8 min-h-screen bg-surface-page">
                <ParentHero parent={parent} childrenCount={childrenCount} failedChildrenCount={failedChildrenCount} />
                
                <StudentTabs children={children} selectedChild={selectedChildIndex} onSelectChild={setSelectedChildIndex} />
                
                <StudentProfileCard 
                    student={childData.student} 
                    academic={childData.academic} 
                    summary={childData.summary} 
                />
                
                <div className="grid grid-cols-2 gap-5 mb-5">
                    <AttendanceCard attendanceData={childData.attendance} />
                    <MarksRadarCard examData={childData.exams} />
                </div>
                
                <div className="mb-5">
                    <MarksBreakdownCard examData={childData.exams} />
                </div>
                
                <div className="grid gap-5 mb-5" style={{ gridTemplateColumns: "2fr 1fr" }}>
                    <ScheduleCard todayClasses={childData.todayClasses} />
                    <div className="flex flex-col gap-5">
                        <AssignmentCard assignmentsData={childData.assignments} summary={childData.summary} />
                    </div>
                </div>
            </div>
        </>
    );
}