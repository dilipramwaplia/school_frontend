import { useQuery } from "@tanstack/react-query";
import {
  Wallet,
  ReceiptText,
  CheckCircle2,
  CalendarDays,
  CreditCard,
  AlertCircle,
  IndianRupee,
  TrendingUp,
  Clock,
  DollarSign,
  FileText,
  User,
  Phone,
  Mail,
  GraduationCap,
  XCircle,
} from "lucide-react";
import { useParentPayments } from "../../../hooks/useQueryMutations";

// ─── SKELETON LOADER ──────────────────────────────────────────────────────────
const PaymentsSkeleton = () => (
  <div className="animate-pulse space-y-8">
    {[1, 2].map((studentIdx) => (
      <div key={studentIdx} className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-surface-card rounded-full border border-border"></div>
          <div className="h-5 bg-surface-card rounded w-48 border border-border"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((cardIdx) => (
            <div key={cardIdx} className="h-28 bg-surface-card border border-border rounded-2xl"></div>
          ))}
        </div>
        <div className="grid gap-3">
          {[1, 2].map((cardIdx) => (
            <div key={cardIdx} className="h-24 bg-surface-card border border-border rounded-2xl"></div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

// ─── UTILS ────────────────────────────────────────────────────────────────────
const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);
};

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getStatusConfig = (status) => {
  switch (status?.toUpperCase()) {
    case "SUCCESS":
    case "COMPLETED":
      return {
        color: "text-success",
        bg: "bg-success/10",
        border: "border-success/20",
        icon: CheckCircle2,
        text: "Success",
      };
    case "PENDING":
      return {
        color: "text-warning",
        bg: "bg-warning/10",
        border: "border-warning/20",
        icon: Clock,
        text: "Pending",
      };
    case "FAILED":
      return {
        color: "text-error",
        bg: "bg-error/10",
        border: "border-error/20",
        icon: AlertCircle,
        text: "Failed",
      };
    default:
      return {
        color: "text-text-secondary",
        bg: "bg-surface-page",
        border: "border-border",
        icon: ReceiptText,
        text: status || "Unknown",
      };
  }
};

const getPaymentStatusBadge = (status) => {
  switch (status?.toLowerCase()) {
    case "paid":
      return {
        color: "text-success",
        bg: "bg-success/10",
        text: "Fully Paid",
        icon: CheckCircle2,
      };
    case "partial":
      return {
        color: "text-warning",
        bg: "bg-warning/10",
        text: "Partial Payment",
        icon: Clock,
      };
    case "pending":
      return {
        color: "text-error",
        bg: "bg-error/10",
        text: "Pending",
        icon: XCircle,
      };
    default:
      return {
        color: "text-text-secondary",
        bg: "bg-surface-page",
        text: status || "Unknown",
        icon: ReceiptText,
      };
  }
};

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────

export default function ParentPayments() {
  const { data: response, isLoading } = useParentPayments();

  const studentsData = response?.data?.data || [];
  const summary = {
    totalStudents: studentsData.length,
    totalFeeCollected: studentsData.reduce((sum, s) => sum + (s.totalPaid || 0), 0),
    totalPendingAmount: studentsData.reduce((sum, s) => sum + (s.pendingAmount || 0), 0),
    overallPaymentStatus: studentsData.every(s => s.paymentStatus === "Paid") ? "All Paid" : 
                         studentsData.some(s => s.paymentStatus === "Partial") ? "Mixed" : "Pending",
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 min-h-screen bg-surface-page">
      {/* ─── HEADER SECTION ─── */}
      <div className="mb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-['Montserrat'] font-bold text-text-heading flex items-center gap-3">
              <div className="p-2.5 bg-primary rounded-xl shadow-lg">
                <Wallet className="text-white" size={24} />
              </div>
              Fee Management Dashboard
            </h1>
            <p className="text-text-secondary mt-2 text-sm">
              Track fee payments, view transaction history, and manage all your children's fee details
            </p>
          </div>
          
          <div className="bg-surface-card border border-border rounded-xl px-4 py-2 shadow-sm">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-text-secondary">Live Updates</span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── SUMMARY CARDS ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-surface-card rounded-xl p-5 border border-border hover:shadow-md transition-all duration-300 group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-text-secondary">Total Students</span>
            <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
              <GraduationCap size={18} className="text-primary" />
            </div>
          </div>
          <div className="text-2xl font-['Montserrat'] font-bold text-text-heading">
            {summary.totalStudents}
          </div>
          <div className="text-xs text-text-secondary mt-2">Enrolled children</div>
        </div>

        <div className="bg-surface-card rounded-xl p-5 border border-border hover:shadow-md transition-all duration-300 group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-text-secondary">Total Fee Amount</span>
            <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
              <DollarSign size={18} className="text-primary" />
            </div>
          </div>
          <div className="text-2xl font-['Montserrat'] font-bold text-text-heading">
            {formatCurrency(studentsData.reduce((sum, s) => sum + (s.totalFee || 0), 0))}
          </div>
          <div className="text-xs text-text-secondary mt-2">Total fee structure</div>
        </div>

        <div className="bg-surface-card rounded-xl p-5 border border-border hover:shadow-md transition-all duration-300 group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-text-secondary">Total Collected</span>
            <div className="p-2 bg-success/10 rounded-lg group-hover:bg-success/20 transition-colors">
              <TrendingUp size={18} className="text-success" />
            </div>
          </div>
          <div className="text-2xl font-['Montserrat'] font-bold text-success">
            {formatCurrency(summary.totalFeeCollected)}
          </div>
          <div className="text-xs text-text-secondary mt-2">
            {((summary.totalFeeCollected / studentsData.reduce((sum, s) => sum + (s.totalFee || 0), 0)) * 100).toFixed(1)}% of total
          </div>
        </div>

        <div className="bg-surface-card rounded-xl p-5 border border-border hover:shadow-md transition-all duration-300 group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-text-secondary">Pending Amount</span>
            <div className="p-2 bg-warning/10 rounded-lg group-hover:bg-warning/20 transition-colors">
              <Clock size={18} className="text-warning" />
            </div>
          </div>
          <div className="text-2xl font-['Montserrat'] font-bold text-warning">
            {formatCurrency(summary.totalPendingAmount)}
          </div>
          <div className="text-xs text-text-secondary mt-2">Due for payment</div>
        </div>
      </div>

      {isLoading ? (
        <PaymentsSkeleton />
      ) : studentsData.length > 0 ? (
        <div className="space-y-6">
          {studentsData.map((studentGroup, index) => {
            const paymentStatusBadge = getPaymentStatusBadge(studentGroup.paymentStatus?.toLowerCase());
            const StatusIcon = paymentStatusBadge.icon;
            const paymentPercentage = studentGroup.totalFee > 0 
              ? ((studentGroup.totalPaid / studentGroup.totalFee) * 100).toFixed(1) 
              : 0;

            return (
              <div key={studentGroup.student?.userId || index} className="animate-fadeIn">
                {/* Student Card */}
                <div className="bg-surface-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300">
                  {/* Student Header */}
                  <div className="bg-gradient-to-r from-primary to-primary/85 px-6 py-5">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center font-['Montserrat'] font-bold text-xl border-2 border-white/30 shadow-lg">
                          {studentGroup.student?.name?.charAt(0)?.toUpperCase() || "S"}
                        </div>
                        <div>
                          <h2 className="text-xl font-['Montserrat'] font-bold text-white">
                            {studentGroup.student?.name || "Unknown Student"}
                          </h2>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/90 mt-1">
                            <span className="flex items-center gap-1">
                              <Mail size={14} /> {studentGroup.student?.email || "No email"}
                            </span>
                            <span className="flex items-center gap-1">
                              <Phone size={14} /> {studentGroup.student?.phone || "No phone"}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className={`px-4 py-2 rounded-xl ${paymentStatusBadge.bg} border border-white/20 backdrop-blur-sm flex items-center gap-2 shadow-sm`}>
                        <StatusIcon size={18} className={paymentStatusBadge.color} />
                        <span className={`font-semibold ${paymentStatusBadge.color}`}>
                          {paymentStatusBadge.text}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Fee Statistics */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 bg-surface-page border-b border-border">
                    <div className="bg-surface-card rounded-xl p-4 border border-border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-text-secondary">Total Fee</span>
                        <DollarSign size={18} className="text-primary" />
                      </div>
                      <div className="text-xl font-['Montserrat'] font-bold text-text-heading">
                        {formatCurrency(studentGroup.totalFee)}
                      </div>
                      <div className="text-xs text-text-secondary mt-1">Annual tuition fee</div>
                    </div>

                    <div className="bg-surface-card rounded-xl p-4 border border-border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-text-secondary">Total Paid</span>
                        <TrendingUp size={18} className="text-success" />
                      </div>
                      <div className="text-xl font-['Montserrat'] font-bold text-success">
                        {formatCurrency(studentGroup.totalPaid)}
                      </div>
                      <div className="text-xs text-text-secondary mt-1">{paymentPercentage}% completed</div>
                    </div>

                    <div className="bg-surface-card rounded-xl p-4 border border-border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-text-secondary">Pending Amount</span>
                        <Clock size={18} className="text-warning" />
                      </div>
                      <div className="text-xl font-['Montserrat'] font-bold text-warning">
                        {formatCurrency(studentGroup.pendingAmount)}
                      </div>
                      <div className="text-xs text-text-secondary mt-1">Yet to pay</div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="px-6 pt-4 pb-6">
                    <div className="flex justify-between text-sm text-text-secondary mb-2">
                      <span className="font-medium">Payment Progress</span>
                      <span className="font-['Montserrat'] font-bold text-primary">{paymentPercentage}%</span>
                    </div>
                    <div className="relative">
                      <div className="w-full bg-surface-page rounded-full h-2.5 border border-border">
                        <div 
                          className="bg-gradient-to-r from-primary to-primary/70 h-2.5 rounded-full transition-all duration-700 relative"
                          style={{ width: `${paymentPercentage}%` }}
                        >
                          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full border-2 border-primary shadow-sm"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Transaction History */}
                  <div className="px-6 pb-6">
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                      <h3 className="text-md font-['Montserrat'] font-semibold text-text-heading flex items-center gap-2">
                        <div className="p-1.5 bg-primary/10 rounded-lg">
                          <ReceiptText size={16} className="text-primary" />
                        </div>
                        Transaction History
                        <span className="text-xs font-normal text-text-secondary bg-surface-page px-2 py-0.5 rounded-full border border-border">
                          {studentGroup.payments?.length || 0} transactions
                        </span>
                      </h3>
                      <div className="text-sm text-text-secondary bg-surface-page px-3 py-1.5 rounded-lg border border-border">
                        Total Amount: <span className="font-['Montserrat'] font-semibold text-success">{formatCurrency(studentGroup.totalPaid)}</span>
                      </div>
                    </div>

                    {studentGroup.payments && studentGroup.payments.length > 0 ? (
                      <div className="space-y-3">
                        {studentGroup.payments.map((payment, paymentIndex) => {
                          const statusConfig = getStatusConfig(payment.status);
                          const StatusIconComponent = statusConfig.icon;

                          return (
                            <div
                              key={paymentIndex}
                              className="group bg-surface-page border border-border rounded-xl p-4 hover:border-primary/30 transition-all duration-300"
                            >
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="flex items-start gap-4">
                                  <div className="w-10 h-10 rounded-lg bg-surface-card border border-border flex items-center justify-center flex-shrink-0 text-text-secondary group-hover:text-primary transition-colors">
                                    <ReceiptText size={18} />
                                  </div>

                                  <div>
                                    <div className="flex items-center gap-1 mb-1">
                                      <IndianRupee size={16} className="text-text-primary" />
                                      <span className="text-xl font-['Montserrat'] font-bold text-text-heading">
                                        {payment.amount?.toLocaleString("en-IN") || 0}
                                      </span>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-secondary">
                                      <span className="flex items-center gap-1.5">
                                        <CreditCard size={12} />
                                        {payment.paymentMode || "N/A"}
                                      </span>
                                      <span className="hidden sm:inline text-border">•</span>
                                      <span className="flex items-center gap-1.5">
                                        <CalendarDays size={12} />
                                        {formatDate(payment.paymentDate)}
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold uppercase border ${statusConfig.bg} ${statusConfig.color} ${statusConfig.border}`}>
                                  <StatusIconComponent size={12} />
                                  {statusConfig.text}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="p-8 bg-surface-page border border-border rounded-xl text-center">
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-12 h-12 bg-surface-card rounded-full flex items-center justify-center border border-border">
                            <ReceiptText className="text-text-secondary opacity-50" size={20} />
                          </div>
                          <p className="text-sm text-text-secondary">No payment records found</p>
                          <p className="text-xs text-text-secondary/70">No transactions have been made yet</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-surface-card border border-dashed border-border rounded-2xl">
          <div className="w-20 h-20 bg-surface-page rounded-full flex items-center justify-center mb-4 border border-border">
            <ReceiptText className="text-text-secondary opacity-50" size={40} />
          </div>
          <h3 className="text-lg font-['Montserrat'] font-bold text-text-primary mb-2">
            No Payment History
          </h3>
          <p className="text-sm text-text-secondary max-w-xs">
            No recorded transactions or fee payments at this time
          </p>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
      `}</style>
    </div>
  );
}