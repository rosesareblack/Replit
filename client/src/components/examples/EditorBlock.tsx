import { EditorBlock, type BlockData } from "../EditorBlock";

export default function EditorBlockExample() {
  const sampleBlock: BlockData = {
    id: "1",
    type: "paragraph",
    content: "This is a sample paragraph block. Hover to see controls.",
  };

  return (
    <div className="p-12">
      <EditorBlock
        block={sampleBlock}
        onUpdate={(id, content) => console.log("Update block:", id, content)}
        onDelete={(id) => console.log("Delete block:", id)}
        onTypeChange={(id, type) => console.log("Change type:", id, type)}
      />
    </div>
  );
}
