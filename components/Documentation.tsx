import React from 'react';
import { BookOpenIcon, CheckCircleIcon, ExclamationCircleIcon, LightBulbIcon } from './Icons';

const Documentation: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 animate-fade-in-up max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-6">
        <div className="bg-indigo-100 p-2.5 rounded-lg text-indigo-600">
           <BookOpenIcon className="w-6 h-6" />
        </div>
        <div>
            <h2 className="text-2xl font-bold text-gray-900">Smart Feedback Analyzer</h2>
            <p className="text-gray-500 text-sm">Documentation & Usage Guide</p>
        </div>
      </div>

      <div className="prose prose-indigo max-w-none text-gray-600">
        <section className="mb-10">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <LightBulbIcon className="w-5 h-5 text-yellow-500" />
            What this app does
          </h3>
          <ul className="list-disc pl-5 space-y-2 ml-1">
            <li>Analyzes customer feedback text from varied sources.</li>
            <li>Detects sentiment (positive / neutral / negative) with high accuracy.</li>
            <li>Extracts key themes, pain points, and specific positive signals.</li>
            <li>Suggests concrete business actions and strategic priorities.</li>
          </ul>
        </section>

        <section className="mb-10">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <CheckCircleIcon className="w-5 h-5 text-green-500" />
            How to use it
          </h3>
          <ol className="list-decimal pl-5 space-y-3 ml-1">
            <li>Choose <strong>Paste Text</strong> or <strong>Upload File</strong> mode.</li>
            <li>
                Paste 1–50 feedback lines into the input box.
                <p className="text-sm text-gray-500 mt-1">Use "Batch Mode" implicitly by pasting multiple lines; the AI will analyze each and aggregate the results.</p>
            </li>
            <li>Click <strong>Analyze Feedback</strong>.</li>
            <li>Review the Dashboard:
                <ul className="list-disc pl-5 mt-2 space-y-1 text-sm bg-gray-50 p-3 rounded-lg border border-gray-100">
                    <li>Sentiment distribution & Score</li>
                    <li>Executive Summary & Strategic Action Plan</li>
                    <li>Deep dive into Themes and individual feedback breakdown</li>
                </ul>
            </li>
          </ol>
        </section>

        <section className="mb-10">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Best input practices</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>Use complete sentences, not single words, for better context.</li>
            <li>Mix positive and negative feedback for richer strategic insights.</li>
            <li>Avoid sensitive or personally identifiable information (PII).</li>
            <li>For batch analysis, ensure each piece of feedback is on a new line.</li>
          </ul>
        </section>

        <section>
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <ExclamationCircleIcon className="w-5 h-5 text-red-400" />
            Current limitations
          </h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>Works best in English.</li>
            <li>Outputs are probabilistic, not absolute truth.</li>
            <li>Not a replacement for human judgment—use as a decision support tool.</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default Documentation;
