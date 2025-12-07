import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { AnalysisResult } from '../types';
import { LightBulbIcon, CheckCircleIcon, ExclamationCircleIcon, TrendingUpIcon, ShieldAlertIcon, ClockIcon, UserGroupIcon, FireIcon, ThumbUpIcon } from './Icons';

interface DashboardProps {
  data: AnalysisResult;
}

const COLORS = ['#10B981', '#9CA3AF', '#EF4444']; // Green (Positive), Gray (Neutral), Red (Negative)

const SentimentBadge = ({ sentiment }: { sentiment: string }) => {
  const styles = {
    positive: 'bg-green-100 text-green-800 border-green-200',
    neutral: 'bg-gray-100 text-gray-800 border-gray-200',
    negative: 'bg-red-100 text-red-800 border-red-200',
  }[sentiment.toLowerCase()] || 'bg-gray-100 text-gray-800';

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${styles}`}>
      {sentiment}
    </span>
  );
};

const SegmentBadge = ({ segment }: { segment: string }) => {
    const styles = {
        promoter: 'bg-indigo-100 text-indigo-800 border-indigo-200',
        passive: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        detractor: 'bg-orange-100 text-orange-800 border-orange-200',
    }[segment.toLowerCase()] || 'bg-gray-100 text-gray-800';

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${styles}`}>
            {segment}
        </span>
    );
};

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  const { overall, per_feedback } = data;
  
  const pieData = [
    { name: 'Positive', value: overall.sentiment_distribution.positive },
    { name: 'Neutral', value: overall.sentiment_distribution.neutral },
    { name: 'Negative', value: overall.sentiment_distribution.negative },
  ].filter(d => d.value > 0);

  // Calculate a rough score for display
  const total = overall.sentiment_distribution.positive + overall.sentiment_distribution.neutral + overall.sentiment_distribution.negative;
  const score = total === 0 ? 0 : Math.round(((overall.sentiment_distribution.positive * 100) + (overall.sentiment_distribution.neutral * 50)) / total);

  return (
    <div className="space-y-8 animate-fade-in-up">
      
      {/* Executive Summary & Sentiment */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
             <div className="flex items-center gap-2 mb-4">
                <TrendingUpIcon className="w-6 h-6 text-indigo-600" />
                <h3 className="text-lg font-bold text-gray-800">Executive Summary</h3>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
                {overall.executive_summary}
            </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
             <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-2">Overall Sentiment</h3>
             <div className="h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={60}
                    paddingAngle={5}
                    dataKey="value"
                    >
                    {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" iconSize={10} />
                </PieChart>
                </ResponsiveContainer>
             </div>
             <div className="text-center mt-2">
                 <span className="text-2xl font-bold text-gray-900">{score}</span>
                 <span className="text-gray-400 text-xs ml-1">/ 100 Score</span>
             </div>
        </div>
      </div>

      {/* Strategic Action Plan (What-if) */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <LightBulbIcon className="w-6 h-6 text-yellow-500" />
            Strategic Action Plan
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Next 7 Days */}
            <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl shadow-sm border border-blue-100">
                <div className="flex items-center gap-2 mb-4 text-blue-700">
                    <ClockIcon className="w-5 h-5" />
                    <h3 className="font-bold">Next 7 Days Priorities</h3>
                </div>
                <ul className="space-y-3">
                    {overall.strategic_analysis.next_7_days_priorities.map((item, idx) => (
                        <li key={idx} className="flex gap-3 text-sm text-gray-700">
                            <span className="font-bold text-blue-500">{idx + 1}.</span>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Immediate Support */}
            <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-xl shadow-sm border border-purple-100">
                <div className="flex items-center gap-2 mb-4 text-purple-700">
                    <UserGroupIcon className="w-5 h-5" />
                    <h3 className="font-bold">Immediate Support Actions</h3>
                </div>
                <ul className="space-y-3">
                    {overall.strategic_analysis.immediate_support_actions.map((item, idx) => (
                        <li key={idx} className="flex gap-2 text-sm text-gray-700">
                            <CheckCircleIcon className="w-4 h-4 text-purple-500 flex-shrink-0 mt-0.5" />
                            {item}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Risk of Inaction */}
            <div className="bg-gradient-to-br from-red-50 to-white p-6 rounded-xl shadow-sm border border-red-100">
                <div className="flex items-center gap-2 mb-4 text-red-700">
                    <ShieldAlertIcon className="w-5 h-5" />
                    <h3 className="font-bold">Risk of Inaction</h3>
                </div>
                <p className="text-sm text-gray-700 italic border-l-2 border-red-300 pl-4 py-1">
                    "{overall.strategic_analysis.risk_of_inaction}"
                </p>
            </div>
        </div>
      </div>

      {/* Deep Dive: Themes, Pain Points, Signals */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Top Themes</h4>
              <div className="flex flex-wrap gap-2">
                  {overall.top_themes.map((theme, i) => (
                      <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                          {theme}
                      </span>
                  ))}
              </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <FireIcon className="w-4 h-4 text-red-500" />
                  Top Pain Points
              </h4>
              <ul className="space-y-2">
                  {overall.top_pain_points.map((point, i) => (
                      <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                          <span className="text-red-400">•</span> {point}
                      </li>
                  ))}
              </ul>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <ThumbUpIcon className="w-4 h-4 text-green-500" />
                  Positive Signals
              </h4>
              <ul className="space-y-2">
                  {overall.top_positive_signals.map((signal, i) => (
                      <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                          <span className="text-green-400">•</span> {signal}
                      </li>
                  ))}
              </ul>
          </div>
      </div>

      {/* Detailed Analysis Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                <ExclamationCircleIcon className="w-5 h-5 text-gray-500" />
                Individual Feedback Analysis ({per_feedback.length})
            </h3>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                        <th className="p-4 font-medium border-b border-gray-100 w-1/5">Segment / Sentiment</th>
                        <th className="p-4 font-medium border-b border-gray-100 w-2/5">Summary & Context</th>
                        <th className="p-4 font-medium border-b border-gray-100 w-2/5">Key Insights</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {per_feedback.map((item, idx) => (
                        <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                            <td className="p-4 align-top">
                                <div className="flex flex-col gap-2 items-start">
                                    <SegmentBadge segment={item.customer_segment} />
                                    <SentimentBadge sentiment={item.sentiment} />
                                </div>
                            </td>
                            <td className="p-4 align-top">
                                <p className="font-medium text-gray-900 mb-2 text-sm">{item.summary}</p>
                                <div className="p-3 bg-gray-50 rounded-lg text-xs text-gray-600 italic border border-gray-100">
                                    "{item.text.length > 150 ? item.text.substring(0, 150) + '...' : item.text}"
                                </div>
                            </td>
                            <td className="p-4 align-top space-y-3">
                                {item.pain_points.length > 0 && (
                                    <div>
                                        <span className="text-xs font-bold text-red-600 uppercase">Pain Points</span>
                                        <div className="flex flex-wrap gap-1 mt-1">
                                            {item.pain_points.map((p, i) => (
                                                <span key={i} className="inline-flex items-center px-1.5 py-0.5 rounded text-xs bg-red-50 text-red-700 border border-red-100">{p}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {item.positive_signals.length > 0 && (
                                    <div>
                                        <span className="text-xs font-bold text-green-600 uppercase">Positives</span>
                                        <div className="flex flex-wrap gap-1 mt-1">
                                            {item.positive_signals.map((p, i) => (
                                                <span key={i} className="inline-flex items-center px-1.5 py-0.5 rounded text-xs bg-green-50 text-green-700 border border-green-100">{p}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
