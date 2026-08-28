## 1. Architecture Design
```mermaid
graph TD
    Frontend["React Frontend (Vite)"] --> Backend["Express Backend"]
    Backend --> Database["SQLite (Mock Data)"]
    Frontend --> External["Mapbox / Three.js"]
```

## 2. Technology Description
- **Frontend**: React@18 + TypeScript + Tailwind CSS + Vite
- **Backend**: Express@4 + TypeScript
- **Database**: SQLite (mock data for demonstration)
- **3D/Video**: Three.js, HTML5 Video API
- **Maps**: Mapbox GL JS (or Leaflet as fallback)
- **State Management**: Zustand
- **Routing**: React Router DOM

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home page |
| /listings | Property listings page |
| /listings/:id | Listing details page |

## 4. API Definitions (if backend exists)
```typescript
// Types
interface Property {
  id: number;
  title: string;
  address: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  type: string;
  amenities: string[];
  videoUrl: string;
  modelUrl: string;
  location: { lat: number; lng: number };
  images: string[];
}

// API Endpoints
// GET /api/properties - Get all properties
// GET /api/properties/:id - Get property by ID
// POST /api/properties - Create new property (homeowner only)
```

## 5. Server Architecture Diagram (if backend exists)
```mermaid
graph TD
    Controller["Controllers (propertyController.ts)"] --> Service["Services (propertyService.ts)"]
    Service --> Repository["Repositories (propertyRepository.ts)"]
    Repository --> Database["SQLite Database"]
```

## 6. Data Model (if applicable)
### 6.1 Data Model Definition
```mermaid
erDiagram
    PROPERTY {
        int id PK
        string title
        string address
        int price
        int bedrooms
        int bathrooms
        int sqft
        string type
        string videoUrl
        string modelUrl
        float lat
        float lng
        json amenities
        json images
    }
```

### 6.2 Data Definition Language
```sql
-- Mock data will be used for demonstration
```
