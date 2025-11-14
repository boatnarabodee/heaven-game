เกมบันไดสวรรค์ — Vite + React (พร้อม assets)
========================================

ไฟล์นี้เป็นโปรเจกต์ Vite + React ตัวอย่างของเกมบันไดสวรรค์
รวม:
- public/board.png  (ภาพกระดาน — คัดมาจากภาพที่คุณส่ง)
- public/sounds/*.wav  (เสียงทดสอบฟรี)
- src/App.jsx  (เกมหลัก)
- README นี้

วิธีใช้งาน (บน Mac)
1. แตกไฟล์ ZIP
2. เปิด Terminal แล้วเข้าโฟลเดอร์โปรเจกต์:
   cd heaven_game_vite
3. ติดตั้ง:
   npm install
4. รันเว็บสำหรับพัฒนา:
   npm run dev
   เปิดเบราว์เซอร์ที่ http://localhost:5173

Deploy ขึ้น Netlify หรือ Vercel (อย่างรวดเร็ว)
- Netlify:
  1. เข้าไปที่ https://app.netlify.com/sites -> New site -> Import from Git
  2. เลือก repo (ถ้าคุณยังไม่มี ให้อัปโหลดโปรเจกต์นี้ไปที่ GitHub)
  3. Build command: npm run build
     Publish directory: dist

- Vercel:
  1. เข้า https://vercel.com/import -> Import Git Repository
  2. เลือก repo, ตั้งค่าดังนี้:
     Framework: Other -> Build command: npm run build
     Output Directory: dist

ไฟล์สำคัญ:
- src/App.jsx : แก้ไขตรรกะเกม และปรับหน้าจอได้ตามต้องการ
- public/board.png : เปลี่ยนภาพกระดานได้ตามต้องการ
- public/sounds/*.wav : ถ้าต้องการเสียงจริง ให้อัปโหลดไฟล์ .mp3 หรือ .wav ของคุณแล้วแทนที่ไฟล์เหล่านี้

ถ้าต้องการ ฉันจะแพ็กโปรเจกต์นี้เป็น ZIP และให้ลิงก์ดาวน์โหลดได้เลย
