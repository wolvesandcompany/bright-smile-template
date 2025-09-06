import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom marker icon
const createCustomIcon = (color: string) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background: ${color};
        width: 40px;
        height: 40px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 4px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <div style="
          transform: rotate(45deg);
          color: white;
          font-size: 18px;
          font-weight: bold;
        ">📍</div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40]
  });
};

const Map = () => {
  const clinicLocation = [40.7128, -74.0060]; // New York City coordinates
  const clinicInfo = {
    name: 'Bright Smile Dental Clinic',
    address: '123 Smile Avenue, Harmony District, New York, NY 10001',
    phone: '(555) 123-4567',
    hours: 'Mon-Fri: 8:00 AM - 6:00 PM, Sat: 9:00 AM - 4:00 PM'
  };

  useEffect(() => {
    // Add custom marker styles
    const style = document.createElement('style');
    style.textContent = `
      .custom-marker {
        background: transparent !important;
        border: none !important;
      }
      .leaflet-popup-content-wrapper {
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.15);
      }
      .leaflet-popup-content {
        margin: 16px;
        font-family: inherit;
      }
      .leaflet-popup-tip {
        background: white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-card overflow-hidden">
      <CardContent className="p-0">
        <div className="h-96 w-full relative">
          <MapContainer
            center={clinicLocation}
            zoom={15}
            style={{ height: '100%', width: '100%' }}
            zoomControl={true}
            scrollWheelZoom={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker 
              position={clinicLocation}
              icon={createCustomIcon('#0ea5e9')}
            >
              <Popup>
                <div className="p-2">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-green-500 rounded-full flex items-center justify-center mr-3">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-800 text-lg">{clinicInfo.name}</h3>
                  </div>
                  
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-start">
                      <MapPin className="w-4 h-4 mr-2 mt-0.5 text-blue-500" />
                      <span>{clinicInfo.address}</span>
                    </div>
                    
                    <div className="flex items-center">
                      <Phone className="w-4 h-4 mr-2 text-green-500" />
                      <a 
                        href={`tel:${clinicInfo.phone}`}
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        {clinicInfo.phone}
                      </a>
                    </div>
                    
                    <div className="flex items-start">
                      <Clock className="w-4 h-4 mr-2 mt-0.5 text-orange-500" />
                      <span>{clinicInfo.hours}</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-3 border-t border-gray-200">
                    <button 
                      className="w-full bg-gradient-to-r from-teal-500 to-green-500 hover:from-teal-600 hover:to-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-300 flex items-center justify-center"
                      onClick={() => {
                        const url = `https://www.google.com/maps/dir/?api=1&destination=${clinicLocation[0]},${clinicLocation[1]}`;
                        window.open(url, '_blank');
                      }}
                    >
                      <Navigation className="w-4 h-4 mr-2" />
                      Get Directions
                    </button>
                  </div>
                </div>
              </Popup>
            </Marker>
          </MapContainer>
          
          {/* Map overlay with clinic info */}
          <div className="absolute top-4 left-4 right-4 z-[1000]">
            <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm">📍 Our Location</h4>
                    <p className="text-xs text-gray-600 mt-1">Click marker for details & directions</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Zoom & Pan to explore</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Map;
