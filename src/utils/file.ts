export const urlToFile = async (url: string) => {
  const response = await fetch(url);
  const blob = await response.blob();

  return new File([blob], 'image.jpg', {
    type: blob.type,
  });
};
