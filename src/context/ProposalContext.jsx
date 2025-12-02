import { createContext, useContext, useState, useEffect } from "react";

const ProposalContext = createContext();

export function ProposalProvider({ children }) {
    const [proposals, setProposals] = useState(() => {
        const saved = localStorage.getItem("tcia_proposals");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem("tcia_proposals", JSON.stringify(proposals));
    }, [proposals]);

    const addProposal = (proposal) => {
        const newProposal = {
            ...proposal,
            id: crypto.randomUUID(),
            status: "Received",
            submittedAt: new Date().toISOString(),
            history: [
                {
                    status: "Received",
                    timestamp: new Date().toISOString(),
                    note: "Proposal submitted",
                },
            ],
        };
        setProposals((prev) => [...prev, newProposal]);
        return newProposal.id;
    };

    const updateStatus = (id, newStatus, note = "") => {
        setProposals((prev) =>
            prev.map((p) => {
                if (p.id === id) {
                    return {
                        ...p,
                        status: newStatus,
                        history: [
                            ...p.history,
                            {
                                status: newStatus,
                                timestamp: new Date().toISOString(),
                                note,
                            },
                        ],
                    };
                }
                return p;
            })
        );
    };

    return (
        <ProposalContext.Provider value={{ proposals, addProposal, updateStatus }}>
            {children}
        </ProposalContext.Provider>
    );
}

export const useProposals = () => useContext(ProposalContext);
