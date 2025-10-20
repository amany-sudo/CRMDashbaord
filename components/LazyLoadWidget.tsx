import React, { useState, useEffect } from 'react';
import { useInView } from '../hooks/useInView';
import WidgetSkeleton from './WidgetSkeleton';

interface LazyLoadWidgetProps {
  children: React.ReactNode;
  eager?: boolean; // To load the widget immediately
  rootMargin?: string;
}

const LazyLoadWidget: React.FC<LazyLoadWidgetProps> = ({ children, eager = false, rootMargin = '200px' }) => {
  const { ref, isInView } = useInView({ rootMargin });
  const [shouldLoad, setShouldLoad] = useState(eager);

  useEffect(() => {
    if (isInView && !shouldLoad) {
      // Simulate a small data fetching delay for a smoother transition
      const timer = setTimeout(() => {
          setShouldLoad(true);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isInView, shouldLoad]);

  if (!shouldLoad) {
    return (
      <div ref={ref} className="min-h-[384px]"> {/* Ensure it has height to be observed */}
        <WidgetSkeleton />
      </div>
    );
  }

  return <>{children}</>;
};

export default LazyLoadWidget;
