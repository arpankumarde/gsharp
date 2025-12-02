"use client";

import CodeEditorWindow from "@/components/blocks/CodeEditor";
import { useState } from "react";

const languages = ["cpp", "javascript", "python", "java"];

const Page = () => {
  const [code, setCode] = useState<string>("Sample output");
  const [language, setLanguage] = useState<string>("javascript");

  const onChange = (a: string, value: string) => {
    console.log(a, value);
    setCode(value);
  };

  return (
    <div>
      <h1>Code Editor</h1>
      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
        {languages.map((lang) => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
      </select>

      <CodeEditorWindow language={language} code={code} onChange={onChange} />
    </div>
  );
};

export default Page;
