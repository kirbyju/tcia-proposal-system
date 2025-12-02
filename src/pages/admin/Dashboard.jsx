import { useState } from "react";
import { Link } from "react-router-dom";
import { useProposals } from "../../context/ProposalContext";
import { AdminLayout } from "../../components/admin/AdminLayout";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Search, Filter, Clock, CheckCircle, AlertCircle } from "lucide-react";

const STATUS_COLORS = {
    "Received": "bg-blue-100 text-blue-800",
    "Preliminary Review": "bg-yellow-100 text-yellow-800",
    "AG Review": "bg-purple-100 text-purple-800",
    "Data Submission Agreement": "bg-orange-100 text-orange-800",
    "Curation": "bg-indigo-100 text-indigo-800",
    "Published": "bg-green-100 text-green-800",
};

export default function Dashboard() {
    const { proposals } = useProposals();
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const filteredProposals = proposals.filter((p) => {
        const matchesSearch =
            p.data.submitterName.toLowerCase().includes(search.toLowerCase()) ||
            (p.data.collectionName || p.data.analysisTitle).toLowerCase().includes(search.toLowerCase());

        const matchesStatus = statusFilter === "All" || p.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (
        <AdminLayout>
            <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-slate-900">Proposal Dashboard</h1>
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-slate-500">Total Proposals: {proposals.length}</span>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative flex-1 w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                            placeholder="Search proposals..."
                            className="pl-10"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2 w-full md:w-auto">
                        <Filter className="h-4 w-4 text-slate-500" />
                        <select
                            className="h-10 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Statuses</option>
                            {Object.keys(STATUS_COLORS).map(status => (
                                <option key={status} value={status}>{status}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* List */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-slate-700">Proposal</th>
                                <th className="px-6 py-4 font-semibold text-slate-700">Submitter</th>
                                <th className="px-6 py-4 font-semibold text-slate-700">Type</th>
                                <th className="px-6 py-4 font-semibold text-slate-700">Status</th>
                                <th className="px-6 py-4 font-semibold text-slate-700">Submitted</th>
                                <th className="px-6 py-4 font-semibold text-slate-700"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredProposals.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                                        No proposals found.
                                    </td>
                                </tr>
                            ) : (
                                filteredProposals.map((proposal) => (
                                    <tr key={proposal.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-slate-900">
                                                {proposal.data.collectionName || proposal.data.analysisTitle}
                                            </div>
                                            <div className="text-xs text-slate-500 truncate max-w-[200px]">
                                                {proposal.data.description}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-slate-900">{proposal.data.submitterName}</div>
                                            <div className="text-xs text-slate-500">{proposal.data.submitterInstitution}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                                                {proposal.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[proposal.status] || "bg-slate-100 text-slate-800"}`}>
                                                {proposal.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-slate-500">
                                            {new Date(proposal.submittedAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Link to={`/admin/proposal/${proposal.id}`}>
                                                <Button variant="secondary" size="sm">View</Button>
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
