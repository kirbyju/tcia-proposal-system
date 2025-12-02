import { Link } from "react-router-dom";
import { FileText, Activity } from "lucide-react";

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
            <div className="max-w-4xl w-full text-center space-y-8">
                <div className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                        TCIA Data Submission Portal
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Welcome to The Cancer Imaging Archive proposal system. Please select the type of data you wish to submit.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mt-12">
                    <Link
                        to="/submit/collection"
                        className="group relative bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-blue-500 text-left"
                    >
                        <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <FileText className="h-6 w-6 text-blue-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                            Collection Proposal
                        </h2>
                        <p className="text-slate-600">
                            Submit a proposal for a new image collection (e.g., clinical trials, research studies).
                        </p>
                    </Link>

                    <Link
                        to="/submit/analysis"
                        className="group relative bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-emerald-500 text-left"
                    >
                        <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <Activity className="h-6 w-6 text-emerald-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                            Analysis Result Proposal
                        </h2>
                        <p className="text-slate-600">
                            Submit derived data or analysis results (e.g., segmentations, radiomics) for existing collections.
                        </p>
                    </Link>
                </div>

                <div className="mt-12">
                    <Link to="/admin" className="text-sm text-slate-400 hover:text-slate-600 transition-colors">
                        Admin Dashboard
                    </Link>
                </div>
            </div>
        </div>
    );
}
