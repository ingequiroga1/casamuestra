import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { PropertyCard, type Property } from './components/PropertyCard';

export default function App() {
  const [activeTab, setActiveTab] = useState('properties');

  // Mock property data
  const properties: Property[] = [
    {
      id: '1',
      title: 'Modern Family House',
      price: '450,000',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc3MDI1NTExNnww&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'available',
      bedrooms: 4,
      bathrooms: 3,
      parking: 2,
      publicLink: 'https://inmoclean.com/property/1'
    },
    {
      id: '2',
      title: 'Luxury Apartment Downtown',
      price: '680,000',
      image: 'https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzAzMTk5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'reserved',
      bedrooms: 3,
      bathrooms: 2,
      parking: 1,
      publicLink: 'https://inmoclean.com/property/2'
    },
    {
      id: '3',
      title: 'Beach House Paradise',
      price: '1,250,000',
      image: 'https://images.unsplash.com/photo-1612431199429-3e358e12506b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMGhvdXNlJTIwc3Vuc2V0fGVufDF8fHx8MTc3MDMzODYzNHww&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'available',
      bedrooms: 5,
      bathrooms: 4,
      parking: 3,
      publicLink: 'https://inmoclean.com/property/3'
    },
    {
      id: '4',
      title: 'City Penthouse Suite',
      price: '890,000',
      image: 'https://images.unsplash.com/photo-1568115286680-d203e08a8be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwcGVudGhvdXNlJTIwdmlld3xlbnwxfHx8fDE3NzAzMzg2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'sold',
      bedrooms: 3,
      bathrooms: 3,
      parking: 2,
      publicLink: 'https://inmoclean.com/property/4'
    },
    {
      id: '5',
      title: 'Suburban Family Home',
      price: '385,000',
      image: 'https://images.unsplash.com/photo-1765765234094-bc009a3bba62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWJ1cmJhbiUyMGZhbWlseSUyMGhvbWV8ZW58MXx8fHwxNzcwMjcwMDU2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'available',
      bedrooms: 4,
      bathrooms: 2,
      parking: 2,
      publicLink: 'https://inmoclean.com/property/5'
    },
    {
      id: '6',
      title: 'Modern Villa with Pool',
      price: '1,450,000',
      image: 'https://images.unsplash.com/photo-1757264119016-7e6b568b810d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB2aWxsYSUyMHBvb2x8ZW58MXx8fHwxNzcwMzIwNjAyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'available',
      bedrooms: 6,
      bathrooms: 5,
      parking: 4,
      publicLink: 'https://inmoclean.com/property/6'
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#F9FAFB]" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto px-8 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-semibold text-[#111827] mb-1">
                My Properties
              </h1>
              <p className="text-[#6B7280]">
                Manage and share your property listings
              </p>
            </div>
            
            <button 
              className="flex items-center gap-2 px-6 py-3 bg-[#2563EB] text-white rounded-lg hover:bg-[#1D4ED8] transition-colors shadow-sm"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">Add Property</span>
            </button>
          </div>

          {/* Property Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
