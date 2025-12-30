
import { VideoItem } from './types';

export const DUMMY_CHANNELS = [
  "TechDaily", "GamerPro", "ChefMaster", "VlogWorld", "ScienceNow", 
  "HistoryBuff", "TravelWithMe", "FitnessGoal", "PodcastHub", "CodingNinja"
];

export const DUMMY_TITLES = [
  "How I Solved the Biggest Problem in Tech",
  "100 Days in the Wilderness Survival Challenge",
  "Why You Are Doing This Wrong (And How to Fix It)",
  "The Secret to Perfect Pasta Every Single Time",
  "The Future of AI: What They Aren't Telling You",
  "I Bought the Cheapest House in My State",
  "Ranking Every Single Character in This Game",
  "My Morning Routine as a Multi-Millionaire",
  "10 Mistakes Every Beginner Makes in 2024",
  "Testing Weird Gadgets from the Dark Web",
  "The Rise and Fall of My Favorite Franchise",
  "Explaining the Most Complex Math Problem",
  "React vs Vue: The Ultimate Comparison",
  "I Tried To Walk Across the Entire Country",
  "The Truth About Why This Project Failed",
  "Everything You Need to Know Before Buying This",
  "Unboxing the Mystery Box from a Yard Sale",
  "Making $10,000 in 24 Hours Using Only Free Tools",
  "Is This the Best Keyboard Ever Made?",
  "Exploring the Abandoned Mall at 3 AM"
];

export const generateDummyData = (count: number): VideoItem[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `dummy-${i}`,
    thumbnail: `https://picsum.photos/seed/${i + 100}/1280/720`,
    title: DUMMY_TITLES[i % DUMMY_TITLES.length],
    channelName: DUMMY_CHANNELS[i % DUMMY_CHANNELS.length],
    views: `${Math.floor(Math.random() * 900) + 1}K views`,
    postedTime: `${Math.floor(Math.random() * 11) + 1} ${Math.random() > 0.5 ? 'hours' : 'days'} ago`,
    avatar: `https://picsum.photos/seed/avatar-${i}/100/100`,
    isUserUploaded: false
  }));
};
