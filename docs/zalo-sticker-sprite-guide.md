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

## Xuất sticker bộ STATIS_NAME

Mở đúng bộ **STATIS_NAME** trên bảng sticker rồi chạy:

```js
(async () => {
  const header = [...document.querySelectorAll('div, span, p')]
    .find(el => el.textContent.trim() === 'STATIS_NAME' && el.getBoundingClientRect().width > 0);

  if (!header) return 'Không tìm thấy mục "STATIS_NAME" trên màn hình. Hãy mở bảng sticker bộ này trước!';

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
  if (!list.length) return 'Chưa quét được ảnh nào trong mục STATIS_NAME!';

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

  return `Hoàn tất! Đã xuất ${list.length} sticker STATIS_NAME sang định dạng PNG nét cao.`;
})();
```
