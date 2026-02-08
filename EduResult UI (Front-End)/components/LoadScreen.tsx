import { Loader2 } from 'lucide-react';

export function LoadScreen() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center">
      <div className="text-center">
        <div className="mb-6">
          <div className="w-20 h-20 bg-[#111111] rounded-2xl flex items-center justify-center mx-auto">
            <span className="text-white text-2xl font-bold">ER</span>
          </div>
        </div>
        <Loader2 className="w-8 h-8 animate-spin text-[#111111] mx-auto mb-4" />
        <p className="text-[#111111]">Initializing...</p>
      </div>
    </div>
  );
}
