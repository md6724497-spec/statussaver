export const generateTagsForMedia = async (mediaUrl: string): Promise<string[]> => {
  await new Promise(resolve => setTimeout(resolve, 1500));

  if (mediaUrl.includes('instagram')) {
    return ['Instagram', 'Social Media', 'Post', 'User Content', 'Lifestyle'];
  }
  if (mediaUrl.includes('facebook')) {
    return ['Facebook', 'Video', 'Social', 'Shared Content', 'Entertainment'];
  }
  if (mediaUrl.includes('cat')) {
    return ['Animal', 'Cat', 'Pet', 'Cute', 'Feline'];
  }
  if (mediaUrl.includes('dog')) {
    return ['Animal', 'Dog', 'Pet', 'Cute', 'Canine', 'Happy'];
  }
  
  return ['Media', 'Downloaded', 'Web Content', 'Visual', 'Modern'];
};
