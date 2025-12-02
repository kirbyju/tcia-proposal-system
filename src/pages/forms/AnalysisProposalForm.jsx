import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useProposals } from "../../context/ProposalContext";
import { analysisProposalSchema } from "../../utils/schemas";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Label } from "../../components/ui/Label";
import { Textarea } from "../../components/ui/Textarea";

export default function AnalysisProposalForm() {
    const navigate = useNavigate();
    const { addProposal } = useProposals();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(analysisProposalSchema),
    });

    const onSubmit = async (data) => {
        await new Promise((resolve) => setTimeout(resolve, 1000));

        addProposal({
            type: "Analysis",
            data,
        });

        navigate("/submitted");
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="bg-white shadow-sm rounded-2xl p-8 border border-slate-200">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-slate-900">Analysis Result Proposal</h1>
                        <p className="text-slate-600 mt-2">
                            Submit derived data or analysis results (e.g., segmentations, radiomics) for existing TCIA collections.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                        {/* Submitter Info */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold text-slate-800 border-b pb-2">Submitter Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label required>Full Name</Label>
                                    <Input {...register("submitterName")} error={errors.submitterName?.message} />
                                </div>
                                <div>
                                    <Label required>Email Address</Label>
                                    <Input {...register("submitterEmail")} error={errors.submitterEmail?.message} />
                                </div>
                                <div className="md:col-span-2">
                                    <Label required>Institution</Label>
                                    <Input {...register("submitterInstitution")} error={errors.submitterInstitution?.message} />
                                </div>
                            </div>
                        </div>

                        {/* Analysis Info */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold text-slate-800 border-b pb-2">Analysis Details</h2>
                            <div>
                                <Label required>Analysis Title</Label>
                                <Input {...register("analysisTitle")} placeholder="e.g., Nodule Segmentations for LUNG-CT-001" error={errors.analysisTitle?.message} />
                            </div>
                            <div>
                                <Label required>Parent Collection(s)</Label>
                                <Input {...register("parentCollection")} placeholder="Which TCIA collection(s) were analyzed?" error={errors.parentCollection?.message} />
                            </div>
                            <div>
                                <Label required>Description / Abstract</Label>
                                <Textarea {...register("description")} placeholder="Describe the methodology and scientific value..." error={errors.description?.message} />
                            </div>
                        </div>

                        {/* Data Info */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold text-slate-800 border-b pb-2">Data Specifications</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label required>Analysis Type</Label>
                                    <Input {...register("analysisType")} placeholder="e.g., Segmentation, Radiomics, Pathomic" error={errors.analysisType?.message} />
                                </div>
                                <div>
                                    <Label required>Number of Subjects</Label>
                                    <Input {...register("subjectCount")} placeholder="e.g., 150" error={errors.subjectCount?.message} />
                                </div>
                            </div>
                        </div>

                        {/* Agreement */}
                        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                            <div className="flex items-start">
                                <input
                                    type="checkbox"
                                    id="agreeToDsa"
                                    className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                    {...register("agreeToDsa")}
                                />
                                <label htmlFor="agreeToDsa" className="ml-2 block text-sm text-slate-700">
                                    I understand that I will be required to sign a <a href="#" className="text-blue-600 hover:underline">Data Submission Agreement</a> before transferring any data.
                                </label>
                            </div>
                            {errors.agreeToDsa && <p className="mt-1 text-sm text-red-500 ml-6">{errors.agreeToDsa.message}</p>}
                        </div>

                        <div className="flex justify-end gap-4">
                            <Button type="button" variant="ghost" onClick={() => navigate("/")}>Cancel</Button>
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? "Submitting..." : "Submit Proposal"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
