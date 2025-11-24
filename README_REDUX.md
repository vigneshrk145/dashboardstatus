# Mixo Ads Dashboard - Redux Toolkit Integration

This project has been configured with **Redux Toolkit** and **RTK Query** for efficient API state management and data fetching.

## 🚀 Redux Setup Overview

### Core Dependencies
- `@reduxjs/toolkit` - Modern Redux development
- `react-redux` - React bindings for Redux

### Architecture

#### 1. Store Configuration (`src/store/index.ts`)
- Centralized Redux store setup
- RTK Query API slice integration
- Favorites slice for local state management

#### 2. API Layer (`src/store/api/apiSlice.ts`)
- **RTK Query** for all API operations
- Automatic caching and background updates
- Error handling and loading states
- Available endpoints:
  - `useGetCampaignsQuery()` - Fetch all campaigns
  - `useGetCampaignQuery(id)` - Fetch single campaign
  - `useGetGlobalInsightsQuery()` - Fetch global insights
  - `useGetCampaignInsightsQuery(campaignId)` - Fetch campaign insights

#### 3. Local State Management (`src/store/slices/favoritesSlice.ts`)
- Campaign favorites functionality
- Actions: `addFavorite`, `removeFavorite`, `toggleFavorite`, `clearFavorites`

#### 4. Typed Hooks (`src/store/hooks.ts`)
- Type-safe Redux hooks
- `useAppDispatch()` and `useAppSelector()`

## 🔧 API Usage Examples

### Fetching Data with RTK Query

```tsx
import { useGetCampaignsQuery, useGetCampaignQuery } from '@/store/api/apiSlice';

// In your component
function Dashboard() {
  const { data: campaignsData, error, isLoading } = useGetCampaignsQuery();
  const campaigns = campaignsData?.campaigns || [];
  
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error occurred</div>;
  
  return (
    <div>
      {campaigns.map(campaign => (
        <div key={campaign.id}>{campaign.name}</div>
      ))}
    </div>
  );
}
```

### Managing Local State

```tsx
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleFavorite } from '@/store/slices/favoritesSlice';

function CampaignCard({ campaign }) {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(state => state.favorites.campaignIds);
  const isFavorite = favorites.includes(campaign.id);
  
  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(campaign.id));
  };
  
  return (
    <button onClick={handleToggleFavorite}>
      {isFavorite ? '❤️' : '🤍'}
    </button>
  );
}
```

## 🔍 Key Features

### 1. **Automatic Caching**
- RTK Query automatically caches API responses
- Reduces unnecessary network requests
- Background updates when data is stale

### 2. **Loading & Error States**
- Built-in loading and error state management
- No need for manual state management
- Consistent UX across all API calls

### 3. **Optimistic Updates**
- Local state changes (favorites) are instant
- No waiting for server responses

### 4. **Type Safety**
- Full TypeScript integration
- Type-safe hooks and API calls
- IntelliSense support

### 5. **Real-time Data**
- Streaming support for live campaign insights
- EventSource integration for real-time updates

## 📁 File Structure

```
src/
├── store/
│   ├── index.ts              # Store configuration
│   ├── hooks.ts              # Typed hooks
│   ├── api/
│   │   └── apiSlice.ts       # RTK Query API definitions
│   └── slices/
│       └── favoritesSlice.ts # Local state slices
├── components/
│   ├── ReduxProvider.tsx     # Redux Provider wrapper
│   ├── CampaignCard.tsx      # Uses Redux for favorites
│   └── CampaignFilters.tsx   # Includes favorites filter
└── app/
    ├── layout.tsx            # Redux Provider integration
    ├── page.tsx              # Dashboard with RTK Query
    └── campaigns/[id]/
        └── page.tsx          # Campaign details with RTK Query
```

## 🎯 Benefits of This Implementation

1. **Reduced Boilerplate**: RTK Query eliminates manual API state management
2. **Better Performance**: Automatic caching and background updates
3. **Developer Experience**: Excellent TypeScript support and DevTools
4. **Maintainability**: Centralized API logic and consistent patterns
5. **Scalability**: Easy to add new endpoints and state slices

## 🚦 Usage in Components

### Dashboard (`src/app/page.tsx`)
- Uses `useGetCampaignsQuery()` and `useGetGlobalInsightsQuery()`
- Integrates favorites filter functionality
- Automatic loading and error states

### Campaign Details (`src/app/campaigns/[id]/page.tsx`)
- Uses `useGetCampaignQuery()` and `useGetCampaignInsightsQuery()`
- Real-time streaming with EventSource
- No direct API service dependencies

### Campaign Card (`src/components/CampaignCard.tsx`)
- Redux state for favorites management
- Optimistic UI updates
- Clean separation of concerns

## 🛠️ Development

The Redux DevTools Extension is supported for debugging:
- View dispatched actions
- Inspect state changes
- Time-travel debugging
- Network request monitoring

Start the development server:
```bash
npm run dev
```

## 🎉 Migration Complete

The old `ApiService` has been completely removed and replaced with:
- ✅ RTK Query for all API calls
- ✅ Redux Toolkit for state management  
- ✅ Type-safe hooks and selectors
- ✅ Automatic caching and background updates
- ✅ Integrated favorites functionality
- ✅ Real-time data streaming support