// This file will contain the mock logic for the profile audit feature.

export const getProfileAudit = (profileUrl) => {
  // In a real application, you would fetch data from the Instagram API
  // and perform a real analysis. For now, we'll return a hardcoded object.

  return {
    profileAudit: {
      bioOptimization: {
        score: 8,
        feedback: "Bio is clear and has a good call to action, but could be more keyword-rich.",
      },
      profilePicture: {
        score: 9,
        feedback: "Profile picture is high-quality and recognizable.",
      },
      highlightsStructure: {
        score: 7,
        feedback: "Highlights are well-organized, but some could have more engaging covers.",
      },
      gridAesthetic: {
        score: 8,
        feedback: "Grid has a consistent color palette and a cohesive visual identity.",
      },
      contentPillars: {
        score: 9,
        feedback: "Content pillars are clear and well-defined.",
      },
      postingConsistency: {
        score: 6,
        feedback: "Posting frequency is a bit sporadic. Aim for 4-7 posts per week.",
      },
      engagementRate: {
        score: 7,
        feedback: "Engagement rate is solid, but could be improved by asking more questions in captions.",
      },
      followerGrowth: {
        score: 8,
        feedback: "Follower growth is steady and positive.",
      },
    },
    contentPerformance: {
      topPerformers: [
        { id: 1, type: "Reel", likes: 1200, comments: 45, reason: "Used a trending audio and a strong hook." },
        { id: 2, type: "Carousel", likes: 950, comments: 32, reason: "Educational content with a high save rate." },
        { id: 3, type: "Reel", likes: 1500, comments: 60, reason: "Relatable humor that drove a lot of shares." },
      ],
      bottomPerformers: [
        { id: 4, type: "Image", likes: 300, comments: 10, reason: "Low-quality image and a weak caption." },
        { id: 5, type: "Reel", likes: 450, comments: 15, reason: "No clear hook in the first 3 seconds." },
        { id: 6, type: "Carousel", likes: 500, comments: 18, reason: "Topic was too niche and didn't resonate with the audience." },
      ],
    },
  };
};
