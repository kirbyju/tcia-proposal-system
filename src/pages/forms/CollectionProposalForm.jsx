import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useProposals } from "../../context/ProposalContext";
import { collectionProposalSchema } from "../../utils/schemas";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Label } from "../../components/ui/Label";
import { Textarea } from "../../components/ui/Textarea";

export default function CollectionProposalForm() {
    const navigate = useNavigate();
    const { addProposal } = useProposals();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(collectionProposalSchema),
    });

    const onSubmit = async (data) => {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        addProposal({
            type: "Collection",
            data,
        });

        navigate("/submitted");
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="bg-white shadow-sm rounded-2xl p-8 border border-slate-200">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-slate-900">New Collection Proposal</h1>
                        <p className="text-slate-600 mt-2">
                            Please provide details about the image collection you wish to submit to TCIA.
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

                        {/* Collection Info */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold text-slate-800 border-b pb-2">Collection Details</h2>
                            <div>
                                <Label required>Collection Name</Label>
                                <Input {...register("collectionName")} placeholder="e.g., LUNG-CT-001" error={errors.collectionName?.message} />
                            </div>
                            <div>
                                <Label required>Description / Abstract</Label>
                                <Textarea {...register("description")} placeholder="Briefly describe the scientific value and origin of the data..." error={errors.description?.message} />
                            </div>
                            <div>
                                <Label>Funding Source (Optional)</Label>
                                <Input {...register("fundingSource")} placeholder="Grant number or agency" />
                            </div>
                        </div>

                        {/* Data Info */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold text-slate-800 border-b pb-2">Data Specifications</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label required>Modalities</Label>
                                    <Input {...register("modalities")} placeholder="e.g., CT, MRI, PT" error={errors.modalities?.message} />
                                </div>
                                <div>
                                    <Label required>Estimated Subject Count</Label>
                                    <Input {...register("subjectCount")} placeholder="e.g., 150" error={errors.subjectCount?.message} />
                                </div>
                                <div>
                                    <Label>Approximate Data Size (Optional)</Label>
                                    <Input {...register("dataSize")} placeholder="e.g., 500 GB" />
                                </div>
                                <div>
                                    <Label required>IRB Status</Label>
                                    <select
                                        className="flex h-10 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        {...register("irbStatus")}
                                    >
                                        <option value="">Select status...</option>
                                        <option value="approved">Approved</option>
                                        <option value="pending">Pending</option>
                                        <option value="exempt">Exempt</option>
                                        <option value="not_applicable">Not Applicable (De-identified)</option>
                                    </select>
                                    {errors.irbStatus && <p className="mt-1 text-sm text-red-500">{errors.irbStatus.message}</p>}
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
