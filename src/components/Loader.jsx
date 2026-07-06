import { Loader2 } from 'lucide-react';

export const Loader = ({ fullPage = false }) => {
  const spinner = <Loader2 className="spinner" size={24} />;
  
  if (fullPage) {
    return (
      <div className="flex justify-center items-center h-full w-full p-8">
        {spinner}
      </div>
    );
  }
  return spinner;
};
