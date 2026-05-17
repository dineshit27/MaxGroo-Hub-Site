"use client";

import { useTweet } from "react-tweet";
import { MagicTweet, TweetSkeleton, TweetNotFound } from "./tweet-card";

export const ClientTweetCard = ({
  id,
  className,
  ...props
}: {
  id: string;
  className?: string;
  [key: string]: any;
}) => {
  const { data, error, isLoading } = useTweet(id);

  if (isLoading) return <TweetSkeleton className={className} />;
  if (error || !data) {
    if (error) console.error("Error fetching tweet:", error);
    return <TweetNotFound className={className} />;
  }

  return <MagicTweet tweet={data} className={className} {...props} />;
};
