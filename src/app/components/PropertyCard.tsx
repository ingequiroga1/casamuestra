import { Bed, Bath, Car, Eye, Edit, Link2, Check } from 'lucide-react';
import { useState } from 'react';

export interface Property {
  id: string;
  title: string;
  price: string;
  image: string;
  status: 'available' | 'reserved' | 'sold';
  bedrooms: number;
  bathrooms: number;
  parking: number;
  publicLink: string;
}

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const [copied, setCopied] = useState(false);

  const statusConfig = {
    available: { bg: '#EFF6FF', text: '#2563EB', label: 'Available' },
    reserved: { bg: '#FEF3C7', text: '#F59E0B', label: 'Reserved' },
    sold: { bg: '#FEE2E2', text: '#EF4444', label: 'Sold' },
  };

  const status = statusConfig[property.status];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(property.publicLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="bg-white rounded-xl overflow-hidden border border-[#E5E7EB] hover:shadow-lg transition-shadow"
      style={{ 
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        fontFamily: 'Inter, sans-serif'
      }}
    >
      {/* Property Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={property.image} 
          alt={property.title}
          className="w-full h-full object-cover"
        />
        <div 
          className="absolute top-3 right-3 px-3 py-1 rounded-full"
          style={{ 
            backgroundColor: status.bg,
            color: status.text,
          }}
        >
          <span className="text-sm font-medium">{status.label}</span>
        </div>
      </div>

      {/* Property Details */}
      <div className="p-5">
        <h3 className="font-semibold text-[#111827] mb-2">
          {property.title}
        </h3>
        
        <p className="text-2xl font-semibold text-[#2563EB] mb-4">
          ${property.price}
        </p>

        {/* Property Features */}
        <div className="flex items-center gap-4 mb-4 text-[#6B7280]">
          <div className="flex items-center gap-1.5">
            <Bed className="w-4 h-4" />
            <span className="text-sm">{property.bedrooms}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-4 h-4" />
            <span className="text-sm">{property.bathrooms}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Car className="w-4 h-4" />
            <span className="text-sm">{property.parking}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button 
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#2563EB] text-white rounded-lg hover:bg-[#1D4ED8] transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span className="text-sm font-medium">View Sheet</span>
          </button>
          
          <button 
            className="px-4 py-2 border border-[#E5E7EB] rounded-lg hover:bg-[#F9FAFB] transition-colors"
          >
            <Edit className="w-4 h-4 text-[#6B7280]" />
          </button>
          
          <button 
            onClick={handleCopyLink}
            className="px-4 py-2 border border-[#E5E7EB] rounded-lg hover:bg-[#F9FAFB] transition-colors relative"
          >
            {copied ? (
              <Check className="w-4 h-4 text-[#22C55E]" />
            ) : (
              <Link2 className="w-4 h-4 text-[#6B7280]" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
