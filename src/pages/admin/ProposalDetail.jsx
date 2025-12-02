import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProposals } from "../../context/ProposalContext";
import { AdminLayout } from "../../components/admin/AdminLayout";
import { Button } from "../../components/ui/Button";
import { Label } from "../../components/ui/Label";
import { Textarea } from "../../components/ui/Textarea";
import { generateDSAPdf } from "../../utils/pdfGenerator";
import { ArrowLeft, Download, MessageSquare, Clock } from "lucide-react";

const STATUS_OPTIONS = [
    "Received",
    "Preliminary Review",
    "AG Review",
    "Data Submission Agreement",
    "Curation",
    "Published",
];

export default function ProposalDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { proposals, updateStatus } = useProposals();
    const [newNote, setNewNote] = useState("");

    const proposal = proposals.find((p) => p.id === id);

    if (!proposal) {
        return (
            <AdminLayout>
                <div className="text-center py-12">
                    <h2 className="text-xl font-semibold text-slate-700">Proposal not found</h2>
                    <Button variant="ghost" onClick={() => navigate("/admin")} className="mt-4">
                        Back to Dashboard
                    </Button>
                </div>
            </AdminLayout>
        );
    }

    const handleStatusChange = (e) => {
        const newStatus = e.target.value;
        updateStatus(proposal.id, newStatus, `Status changed to ${newStatus}`);
    };

    const handleAddNote = (e) => {
        e.preventDefault();
        if (!newNote.trim()) return;
        updateStatus(proposal.id, proposal.status, newNote); // Using updateStatus to add history note
        setNewNote("");
    };

    return (
        <AdminLayout>
            <div className="max-w-6xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm" onClick={() => navigate("/admin")}>
                            <ArrowLeft className="h-4 w-4 mr-1" /> Back
                        </Button>
                        <h1 className="text-2xl font-bold text-slate-900">
                            {proposal.data.collectionName || proposal.data.analysisTitle}
                        </h1>
                        <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm font-medium">
                            {proposal.type}
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" onClick={() => generateDSAPdf(proposal)}>
                            <Download className="h-4 w-4 mr-2" /> Generate DSA
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Details Card */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-6">
                            <h2 className="text-lg font-semibold text-slate-900 border-b pb-2">Proposal Details</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <Label className="text-slate-500">Submitter</Label>
                                    <p className="font-medium">{proposal.data.submitterName}</p>
                                    <p className="text-sm text-slate-600">{proposal.data.submitterEmail}</p>
                                    <p className="text-sm text-slate-600">{proposal.data.submitterInstitution}</p>
                                </div>

                                <div>
                                    <Label className="text-slate-500">Submitted On</Label>
                                    <p className="font-medium">{new Date(proposal.submittedAt).toLocaleDateString()}</p>
                                </div>

                                <div className="md:col-span-2">
                                    <Label className="text-slate-500">Description</Label>
                                    <p className="text-slate-800 whitespace-pre-wrap mt-1">{proposal.data.description}</p>
                                </div>

                                <div>
                                    <Label className="text-slate-500">Subject Count</Label>
                                    <p className="font-medium">{proposal.data.subjectCount}</p>
                                </div>

                                {proposal.data.modalities && (
                                    <div>
                                        <Label className="text-slate-500">Modalities</Label>
                                        <p className="font-medium">{proposal.data.modalities}</p>
                                    </div>
                                )}

                                {proposal.data.analysisType && (
                                    <div>
                                        <Label className="text-slate-500">Analysis Type</Label>
                                        <p className="font-medium">{proposal.data.analysisType}</p>
                                    </div>
                                )}

                                {proposal.data.irbStatus && (
                                    <div>
                                        <Label className="text-slate-500">IRB Status</Label>
                                        <p className="font-medium capitalize">{proposal.data.irbStatus.replace("_", " ")}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar: Status & Meeting Notes */}
                    <div className="space-y-6">
                        {/* Status Card */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4">
                            <h2 className="text-lg font-semibold text-slate-900">Status</h2>
                            <select
                                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={proposal.status}
                                onChange={handleStatusChange}
                            >
                                {STATUS_OPTIONS.map((status) => (
                                    <option key={status} value={status}>{status}</option>
                                ))}
                            </select>
                        </div>

                        {/* Meeting Notes / History */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4 flex flex-col h-[500px]">
                            <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                                <MessageSquare className="h-5 w-5" /> History & Notes
                            </h2>

                            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                                {proposal.history.slice().reverse().map((item, index) => (
                                    <div key={index} className="bg-slate-50 p-3 rounded-lg text-sm border border-slate-100">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="font-semibold text-slate-700">{item.status}</span>
                                            <span className="text-xs text-slate-400 flex items-center gap-1">
                                                <Clock className="h-3 w-3" />
                                                {new Date(item.timestamp).toLocaleDateString()}
                                            </span>
                                        </div>
                                        {item.note && <p className="text-slate-600">{item.note}</p>}
                                    </div>
                                ))}
                            </div>

                            <form onSubmit={handleAddNote} className="pt-4 border-t border-slate-100">
                                <Textarea
                                    placeholder="Add meeting note or comment..."
                                    value={newNote}
                                    onChange={(e) => setNewNote(e.target.value)}
                                    className="mb-2 min-h-[80px]"
                                />
                                <Button type="submit" size="sm" className="w-full" disabled={!newNote.trim()}>
                                    Add Note
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
