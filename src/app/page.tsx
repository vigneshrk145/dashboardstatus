'use client';

import { useState } from 'react';
import { Campaign } from '@/types/campaign';
import { useGetCampaignsQuery, useGetGlobalInsightsQuery } from '@/store/api/apiSlice';
import { useAppSelector } from '@/store/hooks';
import { formatCurrency, formatNumber, formatPercentage } from '@/lib/utils';
import MetricCard from '@/components/MetricCard';
import CampaignCard from '@/components/CampaignCard';
import CampaignFilters from '@/components/CampaignFilters';

export default function Dashboard() {
  // RTK Query hooks
  const { data: campaignsData, error: campaignsError, isLoading: campaignsLoading } = useGetCampaignsQuery();
  const { data: insightsData, error: insightsError, isLoading: insightsLoading } = useGetGlobalInsightsQuery();
  
  // Redux state for favorites
  const favoriteCampaigns = useAppSelector((state) => state.favorites.campaignIds);
  
  // Filter states
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Derived state
  const campaigns = campaignsData?.campaigns || [];
  const insights = insightsData?.insights || null;
  const loading = campaignsLoading || insightsLoading;
  const error = campaignsError || insightsError;

  // Filter campaigns based on selected filters
  const filteredCampaigns = campaigns.filter(campaign => {
    const statusMatch = selectedStatus === 'all' || campaign.status === selectedStatus;
    const platformMatch = selectedPlatform === 'all' || campaign.platforms.includes(selectedPlatform);
    const searchMatch = campaign.name.toLowerCase().includes(searchQuery.toLowerCase());
    const favoriteMatch = !showFavoritesOnly || favoriteCampaigns.includes(campaign.id);
    
    return statusMatch && platformMatch && searchMatch && favoriteMatch;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto mb-4"></div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Loading Dashboard</h3>
          <p className="text-gray-600">Please wait while we fetch your campaign data...</p>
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
            <p className="text-gray-600 mb-4">
              {error && 'data' in error ? (error as any).data?.message || 'An error occurred' : 'Failed to fetch data'}
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200"
            >
              Try Again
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
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Mixo Ads Dashboard
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Monitor your campaign performance and insights in real-time with comprehensive analytics
          </p>
        </div>

        {/* Enhanced Global Metrics */}
        {insights && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <MetricCard
              title="Total Campaigns"
              value={insights.total_campaigns}
              subtitle={`${insights.active_campaigns} active`}
              color="blue"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              }
            />
            <MetricCard
              title="Total Spend"
              value={formatCurrency(insights.total_spend)}
              subtitle={`Avg CPC: ${formatCurrency(insights.avg_cpc)}`}
              color="green"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              }
            />
            <MetricCard
              title="Total Impressions"
              value={formatNumber(insights.total_impressions)}
              subtitle={`CTR: ${formatPercentage(insights.avg_ctr)}`}
              color="purple"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              }
            />
            <MetricCard
              title="Conversions"
              value={formatNumber(insights.total_conversions)}
              subtitle={`Rate: ${formatPercentage(insights.avg_conversion_rate)}`}
              color="orange"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              }
            />
          </div>
        )}

        {/* Filters */}
        <CampaignFilters
          campaigns={campaigns}
          selectedStatus={selectedStatus}
          selectedPlatform={selectedPlatform}
          searchQuery={searchQuery}
          showFavoritesOnly={showFavoritesOnly}
          onStatusChange={setSelectedStatus}
          onPlatformChange={setSelectedPlatform}
          onSearchChange={setSearchQuery}
          onFavoritesToggle={setShowFavoritesOnly}
        />

        {/* Enhanced Results Summary */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Campaign Results</h2>
                <p className="text-gray-600">
                  Showing <span className="font-semibold text-blue-600">{filteredCampaigns.length}</span> of <span className="font-semibold">{campaigns.length}</span> campaigns
                </p>
              </div>
            </div>
            {(selectedStatus !== 'all' || selectedPlatform !== 'all' || searchQuery || showFavoritesOnly) && (
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-500">Active filters:</span>
                {selectedStatus !== 'all' && (
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-md font-medium">
                    Status: {selectedStatus}
                  </span>
                )}
                {selectedPlatform !== 'all' && (
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-md font-medium">
                    Platform: {selectedPlatform}
                  </span>
                )}
                {searchQuery && (
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-md font-medium">
                    Search: "{searchQuery}"
                  </span>
                )}
                {showFavoritesOnly && (
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded-md font-medium">
                    Favorites Only
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Campaign Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
          {filteredCampaigns.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>

        {filteredCampaigns.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-12 max-w-md mx-auto">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.464-.926-6.029-2.43" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">No campaigns found</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We couldn't find any campaigns matching your current filters. Try adjusting your search criteria or clearing filters to see all campaigns.
              </p>
              <button
                onClick={() => {
                  setSelectedStatus('all');
                  setSelectedPlatform('all');
                  setSearchQuery('');
                  setShowFavoritesOnly(false);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Clear All Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
