'use client';

import { useEffect } from 'react';

interface AdSlotProps {
  className?: string;
  adSlot: string;
  adFormat?: 'auto' | 'fluid' | 'rectangle';
  fullWidthResponsive?: boolean;
}

export default function AdSlot({ 
  className = '', 
  adSlot, 
  adFormat = 'auto',
  fullWidthResponsive = true
}: AdSlotProps) {
  useEffect(() => {
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err: any) {
      if (!err.message?.includes('already have ads')) {
        console.error('AdSense error:', err);
      }
    }
  }, []);

  return (
    <div className={`w-full flex items-center justify-center overflow-hidden my-4 ${process.env.NODE_ENV === 'development' ? 'bg-gray-50 border border-gray-100 rounded-xl min-h-[100px]' : ''} ${className}`}>
      {/* 
        DEVELOPMENT PLACEHOLDER
        In development, we show a dummy box to visualize ad placement.
        In production, the AdSense script will replace this with real ads.
      */}
      {process.env.NODE_ENV === 'development' ? (
        <div className="text-gray-400 text-sm font-medium py-8 text-center flex flex-col items-center">
          <span className="block mb-1 text-gray-300">Google AdSense Placeholder</span>
          <span className="text-xs">Slot: {adSlot}</span>
        </div>
      ) : (
        <ins 
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID}
          data-ad-slot={adSlot}
          data-ad-format={adFormat}
          data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
        />
      )}
    </div>
  );
}
