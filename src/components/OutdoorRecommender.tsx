import React, { useState, useEffect } from 'react';
import { MapPin, Cloud, Sun, Trees, ExternalLink, Navigation } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { OutdoorPlace } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const OutdoorRecommender: React.FC = () => {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [places, setPlaces] = useState<OutdoorPlace[]>([]);
  const [loading, setLoading] = useState(false);
  const [weather] = useState({ temp: 22, condition: '晴朗', isHoliday: false });

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => console.error(err)
    );
  }, []);

  const getRecommendations = async () => {
    if (!location) return;
    setLoading(true);
    
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `我在坐标 (${location.lat}, ${location.lng})。今天天气${weather.condition}，气温${weather.temp}度。请推荐我周边的3个适合户外活动的公园或娱乐场所。`,
        config: {
          tools: [{ googleMaps: {} }],
          toolConfig: {
            retrievalConfig: {
              latLng: {
                latitude: location.lat,
                longitude: location.lng
              }
            }
          }
        },
      });

      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks) {
        const mappedPlaces = chunks
          .filter((c: any) => c.maps)
          .map((c: any) => ({
            name: c.maps.title,
            type: '户外场所',
            distance: '附近',
            url: c.maps.uri
          }))
          .slice(0, 3);
        setPlaces(mappedPlaces);
      } else {
        // Fallback mock if no grounding
        setPlaces([
          { name: '中心公园', type: '公园', distance: '1.2km', url: '#' },
          { name: '滨江步道', type: '休闲', distance: '2.5km', url: '#' },
          { name: '森林氧吧', type: '自然', distance: '5.0km', url: '#' }
        ]);
      }
    } catch (error) {
      console.error("Maps grounding failed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (location) getRecommendations();
  }, [location]);

  return (
    <div className="glass-card p-8 rounded-none space-y-8 border-zinc-800/20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trees className="w-3.5 h-3.5 text-zinc-600" />
          <h2 className="text-[10px] font-display font-bold uppercase tracking-[0.3em] text-zinc-500">Escape</h2>
        </div>
        <div className="flex items-center gap-3 border border-zinc-800/50 px-3 py-1">
          <Sun className="w-3 h-3 text-zinc-700" />
          <span className="text-[9px] font-bold text-zinc-700 uppercase tracking-widest">{weather.temp}°C {weather.condition}</span>
        </div>
      </div>

      <p className="text-[10px] text-zinc-600 font-light italic leading-relaxed tracking-tight">
        {weather.condition === '晴朗' ? '外面的世界依然寂静，但至少空气是真实的。' : '即使天空阴沉，也比发光的屏幕更有生命力。'}
      </p>

      <div className="space-y-3">
        {loading ? (
          [1, 2, 3].map(i => (
            <div key={i} className="h-16 border border-zinc-800/30 animate-pulse" />
          ))
        ) : (
          places.map((place, idx) => (
            <a 
              key={idx} 
              href={place.url} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center justify-between p-4 border border-zinc-800/20 bg-zinc-900/10 hover:bg-zinc-800/30 active:border-[#f97316]/30 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-zinc-800/50 flex items-center justify-center group-active:bg-[#f97316]/10 transition-colors">
                  <MapPin className="w-3.5 h-3.5 text-zinc-800 group-active:text-[#f97316]" />
                </div>
                <div>
                  <h4 className="text-[10px] font-light text-zinc-500 uppercase tracking-widest group-active:text-zinc-300">{place.name}</h4>
                  <p className="text-[8px] text-zinc-700 uppercase font-bold tracking-tighter group-active:text-[#b87b66]">{place.type} • {place.distance}</p>
                </div>
              </div>
              <Navigation className="w-3 h-3 text-zinc-800 group-hover:text-zinc-600 group-active:text-[#f97316] transition-colors" />
            </a>
          ))
        )}
      </div>
    </div>
  );
};
