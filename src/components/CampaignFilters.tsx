import { Campaign } from '@/types/campaign';
import { useMemo } from 'react';

interface CampaignFiltersProps {
  campaigns: Campaign[];
  selectedStatus: string;
  selectedPlatform: string;
  searchQuery: string;
  showFavoritesOnly: boolean;
  onStatusChange: (status: string) => void;
  onPlatformChange: (platform: string) => void;
  onSearchChange: (query: string) => void;
  onFavoritesToggle: (showFavorites: boolean) => void;
}

export default function CampaignFilters({
  campaigns,
  selectedStatus,
  selectedPlatform,
  searchQuery,
  showFavoritesOnly,
  onStatusChange,
  onPlatformChange,
  onSearchChange,
  onFavoritesToggle,
}: CampaignFiltersProps) {
  const uniquePlatforms = useMemo(() => {
    const platforms = new Set<string>();
    campaigns.forEach(campaign => {
      campaign.platforms.forEach(platform => platforms.add(platform));
    });
    return Array.from(platforms).sort();
  }, [campaigns]);

  const statuses = ['all', 'active', 'paused', 'completed'];

  const clearFilters = () => {
    onStatusChange('all');
    onPlatformChange('all');
    onSearchChange('');
    onFavoritesToggle(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.414A1 1 0 013 6.707V4z" />
          </svg>
          Filter Campaigns
        </h3>
        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          {campaigns.length} total
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="md:col-span-2">
          <label htmlFor="search" className="block text-sm font-semibold text-gray-700 mb-2">
            Search Campaigns
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              id="search"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by campaign name..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 text-black rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
            />
          </div>
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-semibold text-gray-700 mb-2">
            Campaign Status
          </label>
          <div className="relative">
            <select
              id="status"
              value={selectedStatus}
              onChange={(e) => onStatusChange(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 text-black rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400 appearance-none bg-white cursor-pointer"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="platform" className="block text-sm font-semibold text-gray-700 mb-2">
            Platform
          </label>
          <div className="relative">
            <select
              id="platform"
              value={selectedPlatform}
              onChange={(e) => onPlatformChange(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 text-black rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400 appearance-none bg-white cursor-pointer"
            >
              <option value="all">All Platforms</option>
              {uniquePlatforms.map((platform) => (
                <option key={platform} value={platform}>
                  {platform.charAt(0).toUpperCase() + platform.slice(1)}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Favorites
          </label>
          <button
            onClick={() => onFavoritesToggle(!showFavoritesOnly)}
            className={`w-full px-4 py-3 rounded-xl transition-all duration-200 font-medium flex items-center justify-center gap-2 ${
              showFavoritesOnly
                ? 'bg-red-100 text-red-700 border-2 border-red-300 hover:bg-red-200'
                : 'bg-gray-100 text-gray-700 border-2 border-gray-300 hover:bg-gray-200'
            }`}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {showFavoritesOnly ? 'Favorites Only' : 'Show All'}
          </button>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Show Favorites
          </label>
          <button
            onClick={() => onFavoritesToggle(!showFavoritesOnly)}
            className={`w-full px-4 py-3 rounded-xl transition-all duration-200 font-medium flex items-center justify-center gap-2 ${
              showFavoritesOnly 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <svg className="w-4 h-4" fill={showFavoritesOnly ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {showFavoritesOnly ? 'Show All' : 'Favorites Only'}
          </button>
        </div>

        <div className="flex flex-col justify-end">
          <button
            onClick={clearFilters}
            disabled={selectedStatus === 'all' && selectedPlatform === 'all' && !searchQuery && !showFavoritesOnly}
            className="w-full px-6 py-3 bg-linear-to-r from-gray-100 to-gray-200 text-gray-700 rounded-xl hover:from-gray-200 hover:to-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium flex items-center justify-center gap-2 group"
          >
            <svg className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Clear Filters
          </button>
        </div>
      </div>
    </div>
  );
}