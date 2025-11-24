# Redux Toolkit Integration

This project now includes Redux Toolkit with RTK Query for efficient API state management and caching.

## Features Added

### 🛠️ Redux Toolkit Setup
- **Store Configuration**: Centralized state management with Redux Toolkit
- **RTK Query API Layer**: Declarative data fetching with automatic caching
- **Typed Hooks**: Type-safe Redux hooks for TypeScript
- **Favorites Feature**: Local state management for campaign favorites

### 📦 Installed Dependencies
```json
{
  "@reduxjs/toolkit": "^2.x.x",
  "react-redux": "^9.x.x"
}
```

### 🏗️ Store Structure
```
src/
  store/
    index.ts              # Store configuration
    hooks.ts              # Typed hooks (useAppDispatch, useAppSelector)
    api/
      apiSlice.ts         # RTK Query API definitions
    slices/
      favoritesSlice.ts   # Local state for favorite campaigns
```

### 🔄 API Integration

#### RTK Query Endpoints
- **`getCampaigns`**: Fetch all campaigns with caching
- **`getCampaign`**: Fetch single campaign by ID
- **`getGlobalInsights`**: Fetch dashboard metrics
- **`getCampaignInsights`**: Fetch campaign-specific metrics

#### Generated Hooks
```typescript
// Auto-generated hooks for components
import {
  useGetCampaignsQuery,
  useGetCampaignQuery,
  useGetGlobalInsightsQuery,
  useGetCampaignInsightsQuery,
} from '@/store/api/apiSlice';
```

### ⭐ Favorites Feature
Users can now mark campaigns as favorites:
- **Toggle favorite status** with heart icon on campaign cards
- **Filter by favorites** using the new favorites filter
- **Persistent state** maintained in Redux store

### 🎯 Benefits

#### Performance
- **Automatic Caching**: Avoid duplicate API calls
- **Background Updates**: Refetch data when needed
- **Optimistic Updates**: Immediate UI feedback

#### Developer Experience
- **TypeScript Integration**: Full type safety
- **DevTools Support**: Redux DevTools for debugging
- **Declarative API**: Cleaner component code

#### Code Quality
- **Single Source of Truth**: Centralized state management
- **Predictable State Updates**: Redux patterns
- **Separation of Concerns**: API logic separated from components

### 🚀 Usage Examples

#### In Components
```typescript
// Before (direct API calls)
const [campaigns, setCampaigns] = useState([]);
const [loading, setLoading] = useState(true);
useEffect(() => {
  ApiService.getCampaigns().then(setCampaigns);
}, []);

// After (RTK Query)
const { data: campaignsData, isLoading } = useGetCampaignsQuery();
const campaigns = campaignsData?.campaigns || [];
```

#### Redux State Management
```typescript
// Dispatch actions
const dispatch = useAppDispatch();
dispatch(toggleFavorite(campaignId));

// Select state
const favorites = useAppSelector(state => state.favorites.campaignIds);
```

### 🔧 Configuration

The Redux store is configured in `src/store/index.ts`:
```typescript
export const store = configureStore({
  reducer: {
    api: apiSlice.reducer,
    favorites: favoritesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});
```

### 🔄 Migration Summary

#### Files Updated
- **`src/app/layout.tsx`**: Added ReduxProvider wrapper
- **`src/app/page.tsx`**: Converted to use RTK Query hooks
- **`src/app/campaigns/[id]/page.tsx`**: Converted to use RTK Query hooks
- **`src/components/CampaignCard.tsx`**: Added favorites functionality
- **`src/components/CampaignFilters.tsx`**: Added favorites filter

#### New Files Created
- **`src/store/index.ts`**: Store configuration
- **`src/store/hooks.ts`**: Typed Redux hooks
- **`src/store/api/apiSlice.ts`**: RTK Query API slice
- **`src/store/slices/favoritesSlice.ts`**: Favorites state slice
- **`src/components/ReduxProvider.tsx`**: Provider component

### 🎨 UI Enhancements
- **Favorite button**: Heart icon on campaign cards
- **Favorites filter**: Toggle to show only favorite campaigns
- **Visual feedback**: Different styles for favorited campaigns
- **Improved filters**: Enhanced filter bar with favorites option

### 📝 Notes
- The original `ApiService` class is still available for streaming functionality
- Real-time features (EventSource) continue to work alongside Redux
- All existing functionality preserved while adding Redux benefits
- Type safety maintained throughout the migration