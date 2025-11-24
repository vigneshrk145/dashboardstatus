'use client';

import { useState, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { CampaignInsights } from '@/types/campaign';
import { useGetCampaignQuery, useGetCampaignInsightsQuery } from '@/store/api/apiSlice';
import { formatCurrency, formatNumber, formatPercentage, formatDateTime, getStatusColor, getPlatformColor } from '@/lib/utils';
import MetricCard from '@/components/MetricCard';

export default function CampaignDetail() {
  const params = useParams();
  const router = useRouter();
  const campaignId = params.id as string;

  // RTK Query hooks
  const { data: campaignData, error: campaignError, isLoading: campaignLoading } = useGetCampaignQuery(campaignId);
  const { data: insightsData, error: insightsError, isLoading: insightsLoading } = useGetCampaignInsightsQuery(campaignId);
  
  // Real-time streaming state
  const [realtimeInsights, setRealtimeInsights] = useState<CampaignInsights | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);

  // Derived state
  const campaign = campaignData?.campaign || null;
  const insights = insightsData?.insights || null;
  const loading = campaignLoading || insightsLoading;
  const error = campaignError || insightsError;

  const startRealtimeStream = useCallback(() => {
    if (!campaignId || isStreaming) return;

    setIsStreaming(true);
    const eventSource = new EventSource(`https://mixo-fe-backend-task.vercel.app/campaigns/${campaignId}/insights/stream`);

    eventSource.onmessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        setRealtimeInsights(data);
      } catch (err) {
        console.error('Failed to parse stream data:', err);
      }
    };

    eventSource.onerror = () => {
      setIsStreaming(false);
      eventSource.close();
    };

    return () => {
      setIsStreaming(false);
      eventSource.close();
    };
  }, [campaignId, isStreaming]);

  const stopRealtimeStream = useCallback(() => {
    setIsStreaming(false);
    setRealtimeInsights(null);
  }, []);

  const displayInsights = realtimeInsights || insights;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto mb-4"></div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Loading Campaign</h3>
          <p className="text-gray-600">Fetching campaign details and insights...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <div className="bg-white border border-red-200 rounded-2xl shadow-lg p-8">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Something went wrong</h2>
            <p className="text-gray-600 mb-6">
              {error && 'data' in error ? (error as any).data?.message || 'An error occurred' : 'Failed to fetch campaign data'}
            </p>
            <button
              onClick={() => router.push('/')}
              className="bg-blue-600 hover:bg-blue-700 cursor-pointer hover-pointer text-white font-medium py-3 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.464-.926-6.029-2.43" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Campaign Not Found</h2>
            <p className="text-gray-600 mb-6">The requested campaign could not be found.</p>
            <button
              onClick={() => router.push('/')}
              className="bg-blue-600 hover:bg-blue-700 cursor-pointer text-white font-medium py-3 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Header */}
        <div className="mb-10">
          <button
            onClick={() => router.push('/')}
            className="mb-6 inline-flex items-center gap-2 cursor-pointer text-blue-600 hover:text-blue-800 transition-colors duration-200 font-medium"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </button>
          
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6">
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-gray-900 mb-3">{campaign.name}</h1>
                <div className="flex items-center gap-3 text-gray-600">
                  <span className="inline-flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a1.994 1.994 0 01-1.414.586H7a4 4 0 01-4-4V7a4 4 0 014-4z" />
                    </svg>
                    Campaign ID: {campaign.id}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="inline-flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    Brand ID: {campaign.brand_id}
                  </span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold ${getStatusColor(campaign.status)}`}>
                  <div className={`w-2 h-2 rounded-full ${
                    campaign.status === 'active' ? 'bg-green-400' : 
                    campaign.status === 'paused' ? 'bg-yellow-400' : 'bg-gray-400'
                  }`}></div>
                  {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                </span>
                
                {campaign.status === 'active' && (
                  <div>
                    {!isStreaming ? (
                      <button
                        onClick={startRealtimeStream}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                      >
                        <div className="w-2 h-2 bg-green-300 rounded-full"></div>
                        Start Live Updates
                      </button>
                    ) : (
                      <button
                        onClick={stopRealtimeStream}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
                      >
                        <div className="w-2 h-2 bg-red-300 rounded-full animate-pulse"></div>
                        Stop Live Updates
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Campaign Details */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Campaign Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-600">Total Budget</p>
              <p className="text-xl text-black font-semibold">{formatCurrency(campaign.budget)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Daily Budget</p>
              <p className="text-xl text-black font-semibold">{formatCurrency(campaign.daily_budget)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Created</p>
              <p className="text-xl text-black font-semibold">{formatDateTime(campaign.created_at)}</p>
            </div>
          </div>
          
          <div className="mt-6">
            <p className="text-sm text-gray-600 mb-2">Platforms</p>
            <div className="flex flex-wrap gap-2">
              {campaign.platforms.map((platform) => (
                <span
                  key={platform}
                  className={`px-3 py-1 rounded text-sm font-medium ${getPlatformColor(platform)}`}
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        {displayInsights && (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Performance Metrics</h2>
              <div className="flex items-center space-x-2">
                {realtimeInsights && (
                  <span className="text-sm text-green-600 flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                    Live Data
                  </span>
                )}
                <span className="text-sm text-gray-500">
                  Last updated: {formatDateTime(displayInsights.timestamp)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <MetricCard
                title="Impressions"
                value={formatNumber(displayInsights.impressions)}
              />
              <MetricCard
                title="Clicks"
                value={formatNumber(displayInsights.clicks)}
                subtitle={`CTR: ${formatPercentage(displayInsights.ctr)}`}
              />
              <MetricCard
                title="Spend"
                value={formatCurrency(displayInsights.spend)}
                subtitle={`CPC: ${formatCurrency(displayInsights.cpc)}`}
              />
              <MetricCard
                title="Conversions"
                value={formatNumber(displayInsights.conversions)}
                subtitle={`Rate: ${formatPercentage(displayInsights.conversion_rate)}`}
              />
            </div>

            {/* Additional Metrics */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Performance Indicators</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-600 font-medium">Click-Through Rate</p>
                  <p className="text-2xl font-bold text-blue-900">{formatPercentage(displayInsights.ctr)}</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-600 font-medium">Cost Per Click</p>
                  <p className="text-2xl font-bold text-green-900">{formatCurrency(displayInsights.cpc)}</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm text-purple-600 font-medium">Conversion Rate</p>
                  <p className="text-2xl font-bold text-purple-900">{formatPercentage(displayInsights.conversion_rate)}</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}