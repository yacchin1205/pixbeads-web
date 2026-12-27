for (const poster of document.querySelectorAll('.guide .poster')) {
  poster.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const player = poster.nextElementSibling.content.cloneNode(true);
    const frame = player.querySelector('iframe');
    poster.replaceWith(player);
    frame.focus({ preventScroll: true });
  });
}
