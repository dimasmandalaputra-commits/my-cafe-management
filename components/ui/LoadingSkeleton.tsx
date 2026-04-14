"use client";

import Skeleton from "react-loading-skeleton";

interface LoadingSkeletonProps {
  count?: number;
  height?: number;
}

export function LoadingSkeleton({ count = 1, height = 24 }: LoadingSkeletonProps) {
  return (
    <Skeleton
      count={count}
      height={height}
      baseColor="rgba(255,255,255,0.45)"
      highlightColor="rgba(255,255,255,0.75)"
      borderRadius={18}
    />
  );
}
