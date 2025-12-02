import { jsPDF } from "jspdf";

export function generateDSAPdf(proposal) {
    const doc = new jsPDF();
    const data = proposal.data;

    // Title
    doc.setFontSize(16);
    doc.text("Exhibit A - Data Submission Agreement Details", 20, 20);

    // Submitter Info
    doc.setFontSize(12);
    doc.text("Submitter Information:", 20, 40);
    doc.setFontSize(10);
    doc.text(`Name: ${data.submitterName}`, 25, 50);
    doc.text(`Email: ${data.submitterEmail}`, 25, 55);
    doc.text(`Institution: ${data.submitterInstitution}`, 25, 60);

    // Proposal Info
    doc.setFontSize(12);
    doc.text("Proposal Details:", 20, 80);
    doc.setFontSize(10);

    const title = data.collectionName || data.analysisTitle;
    doc.text(`Title: ${title}`, 25, 90);

    // Handle long description
    const splitDesc = doc.splitTextToSize(`Description: ${data.description}`, 170);
    doc.text(splitDesc, 25, 100);

    let yPos = 100 + (splitDesc.length * 5) + 10;

    // Data Specs
    doc.text(`Subject Count: ${data.subjectCount}`, 25, yPos);
    yPos += 5;

    if (data.modalities) {
        doc.text(`Modalities: ${data.modalities}`, 25, yPos);
        yPos += 5;
    }

    if (data.analysisType) {
        doc.text(`Analysis Type: ${data.analysisType}`, 25, yPos);
        yPos += 5;
    }

    // Footer
    doc.setFontSize(8);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 280);
    doc.text(`Proposal ID: ${proposal.id}`, 20, 285);

    // Save
    doc.save(`TCIA_DSA_Exhibit_A_${title.replace(/[^a-z0-9]/gi, '_')}.pdf`);
}
