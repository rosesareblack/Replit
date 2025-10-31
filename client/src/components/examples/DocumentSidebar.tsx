import { DocumentSidebar } from "../DocumentSidebar";

export default function DocumentSidebarExample() {
  const sampleDocs = [
    {
      id: "1",
      title: "Getting Started",
      children: [
        { id: "1-1", title: "Introduction" },
        { id: "1-2", title: "Quick Start Guide" },
      ],
    },
    {
      id: "2",
      title: "Research Notes",
      children: [
        { id: "2-1", title: "Literature Review" },
        { id: "2-2", title: "Methodology" },
      ],
    },
    { id: "3", title: "Draft Article" },
  ];

  return (
    <DocumentSidebar
      documents={sampleDocs}
      activeDocId="1-1"
      onDocumentSelect={(id) => console.log("Selected:", id)}
      onNewDocument={() => console.log("New document")}
    />
  );
}
