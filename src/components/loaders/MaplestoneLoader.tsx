import { useState, useEffect } from "react";
import MaplestoneLogo from "@/components/ui/MaplestoneLogo";

export default function MaplestoneLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-[#030C10] flex flex-col items-center justify-center transition-opacity duration-700 ease-out">
      <div className="flex flex-col items-center gap-6 animate-in fade-in zoom-in-95 duration-500">
        <MaplestoneLogo variant="vertical" symbolColor="#8E2A22" />
        <div className="w-24 h-[1px] bg-[#EAE5DB]/15 relative overflow-hidden">
          <div className="absolute inset-y-0 left-0 bg-[#C98B3B] w-full animate-[aviation-drift_1.2s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
