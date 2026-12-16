# PAT รถสไลด์ รถบรรทุก • อีซูซุ by ภัทร์ จารุภา — หน้า Bio Link

เว็บไซต์ Bio Link แบบ Static (HTML / CSS / JS ล้วน) สำหรับ **เซลคุณภัทร์ — โชว์รูมอีซูซุสงวนไทยกรุงเทพ สาขาพระราม 2** (จำหน่ายรถยนต์และรถบรรทุก ISUZU ป้ายแดง พร้อมบริการรับต่อตัวถังทุกประเภท)

## วิธีแก้ไขข้อมูล (เบอร์โทร / LINE / Facebook / TikTok / YouTube)
เปิดไฟล์ `config.js` แล้วแก้ไขข้อความหรือ URL ในส่วน `SITE_CONFIG`:
- `phoneDisplay` / `phoneHref`: เบอร์โทรศัพท์หลัก (`081-904-7621`)
- `socials.facebook.url`: ลิงก์เพจ Facebook
- `socials.tiktok.url`: ลิงก์ช่อง TikTok
- `socials.youtube.url`: ลิงก์ช่อง YouTube
- `socials.line.url`: ลิงก์แอดไลน์ (เช่น `https://line.me/ti/p/~yourid`)
- `addressFull` / `mapsUrl`: สถานที่ตั้งและพิกัด Google Maps

## วิธีเปิดดูบนเครื่อง
เปิดไฟล์ `index.html` ด้วยเบราว์เซอร์โดยตรง หรือรันเซิร์ฟเวอร์จำลอง:
```bash
python3 -m http.server 8080
```
แล้วเปิด `http://localhost:8080`

## วิธีนำขึ้นเว็บฟรี
สามารถอัปโหลดโฟลเดอร์นี้ทั้งหมดขึ้น **GitHub Pages**, **Cloudflare Pages**, หรือ **Netlify Drop** ได้ทันทีโดยไม่ต้องตั้งค่า Build ใดๆ
