import React, { useState } from 'react';
import InputSection from './components/InputSection';
import Dashboard from './components/Dashboard';
import Documentation from './components/Documentation';
import { AnalysisResult, AnalysisStatus } from './types';
import { analyzeFeedback } from './services/geminiService';
import { ChartBarIcon } from './components/Icons';

function App() {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [data, setData] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<'home' | 'docs'>('home');

  const handleAnalyze = async (text: string) => {
    setStatus(AnalysisStatus.ANALYZING);
    setError(null);
    try {
      const result = await analyzeFeedback(text);
      setData(result);
      setStatus(AnalysisStatus.COMPLETED);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong during analysis.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const handleReset = () => {
    setStatus(AnalysisStatus.IDLE);
    setData(null);
    setError(null);
    setView('home');
  };

  const handleLogoClick = () => {
    setView('home');
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-gray-900 pb-20">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={handleLogoClick}>
            <div className="bg-indigo-600 p-2 rounded-lg">
                <ChartBarIcon className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">InsightStream</span>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setView('docs')}
              className={`text-sm font-medium transition-colors ${view === 'docs' ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-600'}`}
            >
              Documentation
            </button>
            {status === AnalysisStatus.COMPLETED && (
              <button 
                onClick={handleReset}
                className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
              >
                New Analysis
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {view === 'docs' ? (
          <Documentation />
        ) : (
          <>
            {/* Header Section */}
            <div className="mb-10 text-center max-w-2xl mx-auto">
              <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                Turn Customer Feedback into <span className="text-indigo-600">Actionable Intelligence</span>
              </h1>
              <p className="text-lg text-gray-600">
                Upload reviews, surveys, or support tickets. Our Gemini-powered AI analyzes sentiment, extracts themes, and provides strategic recommendations instantly.
              </p>
            </div>

            {/* Input Section */}
            {status !== AnalysisStatus.COMPLETED && (
              <div className={`transition-opacity duration-500 ${status === AnalysisStatus.ANALYZING ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                <InputSection onAnalyze={handleAnalyze} isLoading={status === AnalysisStatus.ANALYZING} />
              </div>
            )}

            {/* Error State */}
            {status === AnalysisStatus.ERROR && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r-lg">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">
                      {error || "An error occurred while processing your request. Please check your API key or try again."}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Results Dashboard */}
            {status === AnalysisStatus.COMPLETED && data && (
              <Dashboard data={data} />
            )}
          </>
        )}

      </main>
      
      {/* Footer */}
      <footer className="border-t border-gray-200 mt-auto bg-white">
          <div className="max-w-6xl mx-auto px-4 py-6 flex justify-between items-center text-sm text-gray-500">
              <p>&copy; {new Date().getFullYear()} InsightStream AI. All rights reserved.</p>
              <p>Powered by Google Gemini</p>
          </div>
      </footer>
    </div>
  );
}

export default App;
