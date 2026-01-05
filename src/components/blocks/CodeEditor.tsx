"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";

const CodeEditorWindow = ({
  onChange,
  language = "javascript",
  code,
  theme = "vs-dark",
}: {
  onChange: (a: string, b: string) => any;
  language: string;
  code: string;
  theme?: string;
}) => {
  const [value, setValue] = useState<string>(code || "");
  const [currentLanguage, setCurrentLanguage] = useState<string>(
    language || "javascript"
  );

  const handleEditorChange = (value: string | undefined) => {
    setValue(value || "");
    onChange("code", value || "");
  };

  return (
    <div className="w-full h-full" style={{ height: '100%' }}>
      <Editor
        height="100%"
        width="100%"
        defaultLanguage="javascript"
        language={language || "javascript"}
        value={value}
        theme={theme}
        defaultValue="// Start here"
        onChange={handleEditorChange}
        options={{
          fontSize: 14,
          minimap: { enabled: true },
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          wordWrap: "on",
          padding: { top: 16, bottom: 16 },
        }}
      />
    </div>
  );
};
export default CodeEditorWindow;
