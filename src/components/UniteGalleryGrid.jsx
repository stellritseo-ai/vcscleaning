import { useEffect, useRef } from 'react';

export default function UniteGalleryGrid({ id, folder, count }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const galleryEl = document.createElement('div');
    galleryEl.id = id;
    galleryEl.style.display = 'none';

    const items = [];
    for (let i = 1; i <= count; i++) {
      const imgPath = `/project/${folder}/project-thumbnail-${i}.jpeg`;
      items.push(
        `<a href="#">
          <img alt="Vanjerrickos Cleaning Services LLC"
            src="${imgPath}"
            data-image="${imgPath}"
            data-description=""
            style="display:none">
        </a>`
      );
    }
    galleryEl.innerHTML = items.join('');
    host.appendChild(galleryEl);

    const $ = window.jQuery || window.$;
    let api = null;
    if ($ && typeof $(galleryEl).unitegallery === 'function') {
      api = $(galleryEl).unitegallery({
        grid_space_between_cols: 5,
        grid_space_between_rows: 5,
        tile_enable_border: false,
        tile_enable_shadow: false,
        grid_padding: 0,
        tile_width: 250,
        tile_height: 200,
        grid_num_rows: 20,
      });
    }

    return () => {
      if (api && typeof api.destroy === 'function') {
        try {
          api.destroy();
        } catch {
          // Ignore teardown errors from legacy gallery plugin
        }
      }
      host.innerHTML = '';
    };
  }, [id, folder, count]);

  return <div ref={hostRef} />;
}
