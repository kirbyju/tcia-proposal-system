import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { Button } from "../components/ui/Button";

export default function SubmissionConfirmation() {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
            <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg text-center space-y-6">
                <div className="flex justify-center">
                    <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                </div>

                <div className="space-y-2">
                    <h1 className="text-2xl font-bold text-slate-900">Proposal Received!</h1>
                    <p className="text-slate-600">
                        Thank you for submitting your proposal to TCIA. We have sent a confirmation email to the address provided.
                    </p>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-800 text-left">
                    <p className="font-semibold mb-1">Next Steps:</p>
                    <ul className="list-disc list-inside space-y-1">
                        <li>Preliminary review by our team</li>
                        <li>Review at the next Quarterly Advisory Group meeting</li>
                        <li>You will be contacted for any additional questions</li>
                    </ul>
                </div>

                <div className="pt-4">
                    <Link to="/">
                        <Button className="w-full">Return to Home</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
