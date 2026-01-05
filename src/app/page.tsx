"use client";

import CodeEditorWindow from "@/components/blocks/CodeEditor";
import { useState } from "react";
import codeSubmission from "@/utils/codeSubmission";
import checkStatus from "@/utils/checkStatus";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Play, Code2, Maximize2, Minimize2 } from "lucide-react";
import Image from "next/image";

const languages = [
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
];

const languageIdMap: Record<string, number> = {
  javascript: 63,
  python: 71,
  java: 62,
  cpp: 54,
};

const Page = () => {
  const [code, setCode] = useState<string>("");
  const [language, setLanguage] = useState<string>("javascript");
  const [input, setInput] = useState<string>("");
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const onChange = (a: string, value: string) => {
    setCode(value);
  };

  const handleRun = async () => {
    setLoading(true);
    setResult("");
    try {
      const languageId = languageIdMap[language] || 63;
      const data = await codeSubmission(code, languageId, input);

      if (data.token) {
        const resultData = await checkStatus(data.token);

        if (resultData.status?.description === "Accepted") {
          setResult(atob(resultData.stdout || ""));
        } else {
          setResult(resultData.status?.description || "Error");
        }
      }
    } catch (error) {
      setResult("Error executing code");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-[#0d1831] text-white shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-lg">
                <Image src="/favicon.ico" alt="Logo" width={50} height={50} />
                {/* <Code2 className="w-6 h-6 text-[#1e3a8a]" /> */}
              </div>
              <div>
                <h1 className="text-2xl font-bold">Codekerdos</h1>
                <p className="text-sm text-blue-200">Code Playground</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className={`${isFullscreen ? "fixed inset-0 z-50 bg-white" : ""}`}>
        <div
          className={`${
            isFullscreen
              ? "h-screen flex flex-col"
              : "h-[calc(100vh-100px)] flex flex-col"
          }`}
        >
          {/* Editor and Output */}
          <div
            className={`${
              isFullscreen
                ? "flex-1 grid grid-cols-1 lg:grid-cols-2 gap-0"
                : "flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 px-6 py-6"
            }`}
          >
            {/* Code Editor */}
            <div
              className={`bg-white ${
                isFullscreen
                  ? "rounded-none shadow-none border-r border-gray-200"
                  : "rounded-lg shadow-lg border border-gray-200"
              } overflow-hidden flex flex-col`}
            >
              <div className="h-16 bg-[#2d2d2d] px-4 py-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#d4af37]"></div>
                  <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                  <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                  <span className="ml-4 text-white text-sm font-medium">
                    {languages.find((l) => l.value === language)?.label ||
                      "Code Editor"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger className="w-[140px] h-8 bg-white/10 border-white/20 text-white hover:bg-white/20 [&>span]:text-white [&_svg]:text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map((lang) => (
                        <SelectItem key={lang.value} value={lang.value}>
                          {lang.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    onClick={handleRun}
                    disabled={loading}
                    size="sm"
                    className="bg-gradient-to-r from-[#d4af37] to-[#fbbf24] hover:from-[#b8860b] hover:to-[#d4af37] text-[#1e3a8a] font-bold px-4 h-8 shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <div className="w-3 h-3 border-2 border-[#1e3a8a] border-t-transparent rounded-full animate-spin mr-2"></div>
                        Running...
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3 mr-1" />
                        Run
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={() => setIsFullscreen(!isFullscreen)}
                    size="sm"
                    variant="ghost"
                    className="text-white hover:bg-white/20 h-8 w-8 p-0"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
              <div className="flex-1 overflow-hidden">
                <CodeEditorWindow
                  language={language}
                  code={code}
                  onChange={onChange}
                />
              </div>
            </div>

            {/* Input & Output Panel - Terminal Style */}
            <div
              className={`bg-[#1e1e1e] ${
                isFullscreen
                  ? "rounded-none shadow-none"
                  : "rounded-lg shadow-lg border border-gray-800"
              } flex flex-col overflow-hidden`}
            >
              {/* Split into Input and Output */}
              <div className="flex-1 flex flex-col">
                {/* Input Section */}
                <div className="flex-1 flex flex-col border-b border-gray-700">
                  <div className="h-16 bg-[#2d2d2d] px-4 py-3 flex items-center justify-between gap-2 border-b border-gray-700">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                      <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                      <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                      <span className="ml-4 text-gray-300 text-sm font-medium">
                        Input
                      </span>
                    </div>
                    <Button
                      onClick={() => setIsFullscreen(!isFullscreen)}
                      size="sm"
                      variant="ghost"
                      className="text-gray-400 hover:bg-gray-700 hover:text-gray-200 h-8 w-8 p-0"
                    >
                      {isFullscreen ? (
                        <Minimize2 className="w-4 h-4" />
                      ) : (
                        <Maximize2 className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  <div className="flex-1 bg-[#1e1e1e] overflow-hidden">
                    <Textarea
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Enter input here..."
                      className="w-full h-full bg-[#1e1e1e] text-[#d4d4d4] border-0 rounded-none font-mono text-sm resize-none focus-visible:ring-0 p-4"
                      style={{ minHeight: "100%" }}
                    />
                  </div>
                </div>

                {/* Output Section */}
                <div className="flex-1 flex flex-col">
                  <div className="h-16 bg-[#2d2d2d] px-4 py-3 flex items-center gap-2 border-b border-gray-700">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                    <span className="ml-4 text-gray-300 text-sm font-medium">
                      Output
                    </span>
                  </div>
                  <div className="flex-1 bg-[#1e1e1e] overflow-auto p-4">
                    {result ? (
                      <pre className="whitespace-pre-wrap font-mono text-sm text-[#d4d4d4] leading-relaxed">
                        {result}
                      </pre>
                    ) : (
                      <div className="h-full flex items-center justify-center">
                        <div className="text-center">
                          <div className="font-mono text-[#858585] text-sm mb-2">
                            Waiting for output...
                          </div>
                          <div className="text-[#858585] text-xs mt-4">
                            Run your code to see the results here
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
