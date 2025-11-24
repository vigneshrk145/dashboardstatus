import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { 
  CampaignsResponse, 
  CampaignResponse, 
  InsightsResponse, 
  CampaignInsightsResponse,
  CampaignInsights 
} from '@/types/campaign';

const API_BASE_URL = 'https://mixo-fe-backend-task.vercel.app';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
  }),
  tagTypes: ['Campaign', 'Insights', 'CampaignInsights'],
  endpoints: (builder) => ({
    // Campaigns
    getCampaigns: builder.query<CampaignsResponse, void>({
      query: () => '/campaigns',
      providesTags: ['Campaign'],
    }),
    getCampaign: builder.query<CampaignResponse, string>({
      query: (id) => `/campaigns/${id}`,
      providesTags: (result, error, id) => [{ type: 'Campaign', id }],
    }),
    
    // Global Insights
    getGlobalInsights: builder.query<InsightsResponse, void>({
      query: () => '/campaigns/insights',
      providesTags: ['Insights'],
    }),
    
    // Campaign Insights
    getCampaignInsights: builder.query<CampaignInsightsResponse, string>({
      query: (campaignId) => `/campaigns/${campaignId}/insights`,
      providesTags: (result, error, campaignId) => [{ type: 'CampaignInsights', id: campaignId }],
    }),
  }),
});

export const {
  useGetCampaignsQuery,
  useGetCampaignQuery,
  useGetGlobalInsightsQuery,
  useGetCampaignInsightsQuery,
} = apiSlice;