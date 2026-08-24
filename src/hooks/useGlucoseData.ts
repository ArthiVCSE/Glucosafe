import { useState, useEffect } from 'react';

export interface GlucoseDataPoint {
  time: string;
  glucose: number;
  carbs?: number;
  insulin?: number;
}

export function useGlucoseData() {
  const [data, setData] = useState<GlucoseDataPoint[]>([]);
  const [currentGlucose, setCurrentGlucose] = useState<number>(115);
  const [trend, setTrend] = useState<"steady" | "rising" | "falling">("steady");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      const mockData: GlucoseDataPoint[] = Array.from({ length: 24 }).map((_, i) => {
        const hour = i;
        const baseGlucose = 100 + Math.sin(i / 3) * 30 + (Math.random() * 10);
        return {
          time: `${hour.toString().padStart(2, '0')}:00`,
          glucose: Math.round(baseGlucose),
          ...(i === 8 && { carbs: 45, insulin: 4 }), // Breakfast
          ...(i === 13 && { carbs: 60, insulin: 6 }), // Lunch
          ...(i === 19 && { carbs: 50, insulin: 5 }), // Dinner
        };
      });
      setData(mockData);
      setLoading(false);
    }, 800);
  }, []);

  return { data, currentGlucose, trend, loading };
}
