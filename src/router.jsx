import { createBrowserRouter } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import CollectionProposalForm from "./pages/forms/CollectionProposalForm";
import AnalysisProposalForm from "./pages/forms/AnalysisProposalForm";
import Dashboard from "./pages/admin/Dashboard";
import ProposalDetail from "./pages/admin/ProposalDetail";
import SubmissionConfirmation from "./pages/SubmissionConfirmation";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <LandingPage />,
    },
    {
        path: "/submit/collection",
        element: <CollectionProposalForm />,
    },
    {
        path: "/submit/analysis",
        element: <AnalysisProposalForm />,
    },
    {
        path: "/admin",
        element: <Dashboard />,
    },
    {
        path: "/admin/proposal/:id",
        element: <ProposalDetail />,
    },
    {
        path: "/submitted",
        element: <SubmissionConfirmation />,
    },
]);
