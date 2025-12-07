import React, { useState, ChangeEvent } from 'react';
import { CloudUploadIcon, ClipboardIcon } from './Icons';

interface InputSectionProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onAnalyze, isLoading }) => {
  const [activeTab, setActiveTab] = useState<'text' | 'file'>('text');
  const [inputText, setInputText] = useState('');
  const [fileName, setFileName] = useState('');

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const text = await file.text();
      setInputText(text);
    }
  };

  const handleSubmit = () => {
    if (!inputText.trim()) return;
    onAnalyze(inputText);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden mb-8 transition-all duration-300 hover:shadow-xl">
      <div className="border-b border-gray-100 flex">
        <button
          onClick={() => setActiveTab('text')}
          className={`flex-1 py-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
            activeTab === 'text'
              ? 'bg-indigo-50 text-indigo-600 border-b-2 border-indigo-600'
              : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <ClipboardIcon className="w-4 h-4" />
          Paste Text
        </button>
        <button
          onClick={() => setActiveTab('file')}
          className={`flex-1 py-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
            activeTab === 'file'
              ? 'bg-indigo-50 text-indigo-600 border-b-2 border-indigo-600'
              : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <CloudUploadIcon className="w-4 h-4" />
          Upload File
        </button>
      </div>

      <div className="p-6">
        {activeTab === 'text' ? (
          <div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste customer reviews, survey responses, or support tickets here..."
              className="w-full h-48 p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none text-gray-700 bg-gray-50"
            />
            <p className="text-xs text-gray-500 mt-2 text-right">
              Tip: Paste 5–50 feedback lines, one per line, mixing positive and negative comments.
            </p>
          </div>
        ) : (
          <div className="h-48 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer relative group">
            <input
              type="file"
              accept=".txt,.csv,.json,.md"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="flex flex-col items-center pointer-events-none">
              <CloudUploadIcon className="w-10 h-10 text-gray-400 mb-3 group-hover:text-indigo-500 transition-colors" />
              <p className="text-gray-600 font-medium">
                {fileName ? fileName : "Click to upload or drag and drop"}
              </p>
              <p className="text-gray-400 text-sm mt-1">TXT, CSV, JSON</p>
            </div>
          </div>
        )}

        <div className="mt-4 flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={!inputText.trim() || isLoading}
            className={`px-8 py-3 rounded-lg font-semibold text-white transition-all transform hover:scale-105 active:scale-95 ${
              !inputText.trim() || isLoading
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </span>
            ) : (
              'Analyze Feedback'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default InputSection;
