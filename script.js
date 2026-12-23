const playButton = document.getElementById('play-trailer');
playButton.addEventListener('click', () => {
  const video = document.createElement('iframe');
  video.src = 'https://www.youtube-nocookie.com/embed/4jK7TfzzioQ?autoplay=1';
  video.title = 'Morphlings gameplay trailer';
  video.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  video.allowFullscreen = true;
  playButton.replaceWith(video);
});
