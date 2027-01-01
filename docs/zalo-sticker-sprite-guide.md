# Lấy sprite sticker Zalo

Mở trang Zalo Web có sticker, đăng nhập và mở panel sticker. Hover qua từng sticker để trình duyệt tải sprite sheet, sau đó mở DevTools (`F12`) → Console và chạy:

```js
(async () => {
  const spriteUrls = new Set();

  performance.getEntriesByType('resource').forEach(r => {
    if (r.name.includes('emoticon/sprite')) spriteUrls.add(r.name);
  });

  document.querySelectorAll('*').forEach(el => {
    const bg = getComputedStyle(el).backgroundImage;
    if (bg && bg.includes('emoticon/sprite')) {
      const m = bg.match(/url\(["']?(.*?)["']?\)/);
      if (m) spriteUrls.add(m[1]);
    }
  });

  const list = [...spriteUrls];
  if (!list.length) {
    return 'Chưa có file sprite nào được nạp! Hãy dùng chuột rê qua các sticker rồi chạy lại.';
  }

  for (let i = 0; i < list.length; i++) {
    try {
      const eid = new URL(list[i]).searchParams.get('eid') || (i + 1);
      const blob = await (await fetch(list[i])).blob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `troc_trang_${eid}.png`;
      a.click();
      await new Promise(r => setTimeout(r, 300));
    } catch (error) {}
  }

  return `Đã tải xong ${list.length} file Sprite Sheet của sticker!`;
})();
```

Ghi chú: script cần chạy trong trang Zalo và hover đủ các sticker để nạp sprite. Tên file dùng `eid` nếu URL có tham số này.

## Xuất sticker bộ STATIC_NAME

Mở đúng bộ **STATIC_NAME** trên bảng sticker rồi chạy:

```js
(async () => {
  const header = [...document.querySelectorAll('div, span, p')]
    .find(el => el.textContent.trim() === 'STATIC_NAME' && el.getBoundingClientRect().width > 0);

  if (!header) return 'Không tìm thấy mục "STATIC_NAME" trên màn hình. Hãy mở bảng sticker bộ này trước!';

  const headerTop = header.getBoundingClientRect().top;
  const urls = new Set();

  document.querySelectorAll('div, img').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top > headerTop && rect.top < headerTop + 450 && rect.width >= 50 && rect.width <= 120) {
      if (el.tagName === 'IMG' && el.src.includes('emoticon')) urls.add(el.src);

      const bg = getComputedStyle(el).backgroundImage;
      if (bg && bg.includes('emoticon')) {
        const match = bg.match(/url\(["']?(.*?)["']?\)/);
        if (match) urls.add(match[1]);
      }
    }
  });

  const list = [...urls];
  if (!list.length) return 'Chưa quét được ảnh nào trong mục STATIC_NAME!';

  for (let i = 0; i < list.length; i++) {
    try {
      const eid = new URL(list[i]).searchParams.get('eid') || (i + 1);
      const hdUrl = list[i].replace(/size=\d+/, 'size=240');
      const blob = await (await fetch(hdUrl)).blob();
      const bitmap = await createImageBitmap(blob);
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      canvas.getContext('2d').drawImage(bitmap, 0, 0);

      await new Promise(resolve => {
        canvas.toBlob(pngBlob => {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(pngBlob);
          a.download = `troc_trang_${eid}.png`;
          a.click();
          setTimeout(resolve, 300);
        }, 'image/png');
      });
    } catch (error) {}
  }

  return `Hoàn tất! Đã xuất ${list.length} sticker STATIC_NAME sang định dạng PNG nét cao.`;
})();
```

### Cách 2: xuất trực tiếp từ `div.sticker` theo tiêu đề bộ

Đổi `packPrefix` thành tên thư mục và `count` thành số sticker cần tải:

```js
(async () => {
  const packPrefix = 'quynh_aka_2';
  const count = 16;
  const titleEl = [...document.querySelectorAll('*')]
    .find(el => el.textContent.trim().toLowerCase() === 'quỳnh aka 2' && el.children.length === 0);

  if (!titleEl) return 'Không tìm thấy tiêu đề!';
  const titleRect = titleEl.getBoundingClientRect();
  const items = [...document.querySelectorAll('div.sticker')]
    .map(el => ({
      el,
      rect:el.getBoundingClientRect(),
      background:el.style.backgroundImage || getComputedStyle(el).backgroundImage
    }))
    .filter(item => item.rect.top > titleRect.top && item.rect.width > 0 && item.background.includes('emoticon'))
    .sort((a,b) => Math.abs(a.rect.top - b.rect.top) < 10
      ? a.rect.left - b.rect.left
      : a.rect.top - b.rect.top)
    .slice(0,count);

  if (!items.length) return 'Không tìm thấy thẻ div.sticker nào!';

  for (let i = 0; i < items.length; i++) {
    try {
      const url = items[i].background.match(/url\(["']?(.*?)["']?\)/)[1];
      const eid = new URL(url).searchParams.get('eid') || (i + 1);
      const hdUrl = url.replace(/size=\d+/, 'size=240');
      const blob = await (await fetch(hdUrl)).blob();
      const bitmap = await createImageBitmap(blob);
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      canvas.getContext('2d').drawImage(bitmap, 0, 0);

      await new Promise(resolve => {
        canvas.toBlob(pngBlob => {
          const link = document.createElement('a');
          link.href = URL.createObjectURL(pngBlob);
          link.download = `${packPrefix}_${eid}.png`;
          link.click();
          setTimeout(resolve, 300);
        }, 'image/png');
      });
    } catch (error) {}
  }

  return `Hoàn tất! Đã tải đúng ${items.length} sticker bộ ${packPrefix}.`;
})();
```

## Xuất sticker từ trang chi tiết Zalo Store

Mở trang chi tiết sticker/bộ sticker trên Zalo Store, chờ ảnh tải xong rồi chạy:

```js
(async () => {
  const items = [];

  document.querySelectorAll('img, div, span').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.width >= 80 && rect.width <= 200 && rect.height >= 80 && rect.height <= 200) {
      let url = '';
      if (el.tagName === 'IMG' && el.src && !el.src.includes('qr')) url = el.src;

      const bg = getComputedStyle(el).backgroundImage;
      if (!url && bg && bg.startsWith('url(')) {
        const match = bg.match(/url\(["']?(.*?)["']?\)/);
        if (match) url = match[1];
      }

      const card = el.closest('li, div[class*="item"], div[class*="sticker"]') || el.parentElement;
      const idMatch = card?.innerText?.match(/ID:\s*([a-zA-Z0-9]+)/);
      if (url && !url.startsWith('data:')) items.push({ url, id:idMatch ? idMatch[1] : null });
    }
  });

  const unique = [];
  const seen = new Set();
  for (const item of items) {
    if (seen.has(item.url)) continue;
    seen.add(item.url);
    unique.push(item);
  }

  if (!unique.length) return 'Không tìm thấy ảnh sticker nào trên trang!';

  for (let i = 0; i < unique.length; i++) {
    try {
      const hdUrl = unique[i].url.replace(/size=\d+/, 'size=240');
      const blob = await (await fetch(hdUrl)).blob();
      const bitmap = await createImageBitmap(blob);
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      canvas.getContext('2d').drawImage(bitmap, 0, 0);
      const fileName = unique[i].id
        ? `STORE_OUTPUT_${unique[i].id}.png`
        : `STORE_OUTPUT_${i + 1}.png`;

      await new Promise(resolve => {
        canvas.toBlob(pngBlob => {
          const link = document.createElement('a');
          link.href = URL.createObjectURL(pngBlob);
          link.download = fileName;
          link.click();
          setTimeout(resolve, 300);
        }, 'image/png');
      });
    } catch (error) {}
  }

  return `Hoàn tất! Đã tải về ${unique.length} sticker chất lượng cao.`;
})();
```
