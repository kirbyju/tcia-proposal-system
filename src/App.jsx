import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { ProposalProvider } from "./context/ProposalContext";

function App() {
  return (
    <ProposalProvider>
      <RouterProvider router={router} />
    </ProposalProvider>
  );
}

export default App;
