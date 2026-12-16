/**
 * ไฟล์ตั้งค่าหลักสำหรับหน้า Bio Link — อีซูซุ by ภัทร์ จารุภา (PAT รถบรรทุก)
 * แก้ไขเบอร์โทร ลิงก์โซเชียล ที่อยู่ หรือรายการบริการได้ที่ไฟล์นี้ไฟล์เดียว
 */
const SITE_CONFIG = {
  // รูปโปรไฟล์ (ใส่ path รูปภาพ หรือปล่อยว่าง "" เพื่อใช้ไอคอนรถสไลด์)
  avatarImage: "./assets/profile.jpg",
  avatarAlt: "เซลคุณภัทร์ — โชว์รูมอีซูซุสงวนไทยกรุงเทพ สาขาพระราม 2",

  // ข้อมูลแบรนด์หลัก
  brandName: "PAT รถบรรทุก • อีซูซุ",
  subTitle: "เซลคุณภัทร์ • โชว์รูมอีซูซุสงวนไทยกรุงเทพ สาขาพระราม 2",
  statusText: "จำหน่าย ISUZU ป้ายแดง & ต่อตัวถังครบวงจร",
  locationShort: "โชว์รูมอีซูซุสงวนไทยกรุงเทพ สาขาพระราม 2",
  bio: "จำหน่ายรถยนต์และรถบรรทุก ISUZU ป้ายแดงทุกรุ่น พร้อมบริการรับต่อตัวถังทุกประเภท เช่น รถสไลด์ออน ตู้ทึบ ตู้เย็น ลิฟท์ท้าย รถเครน และเซ็ตช่วงล่างพร้อมใช้งาน",

  // เบอร์โทรศัพท์หลัก
  callTitle: "โทรปรึกษา / สอบถามโปรโมชัน (เซลคุณภัทร์)",
  phoneDisplay: "081-904-7621",
  phoneHref: "tel:0819047621",

  // ที่อยู่และ Google Maps
  addressFull: "โชว์รูมอีซูซุสงวนไทยกรุงเทพ สาขาพระราม 2",
  mapsLabel: "ดูแผนที่โชว์รูม (สาขาพระราม 2)",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("โชว์รูมอีซูซุสงวนไทยกรุงเทพ สาขาพระราม 2"),

  // ช่องทางโซเชียลมีเดีย
  socials: {
    facebook: {
      name: "Facebook",
      handle: "เพจ อีซูซุ by ภัทร์ จารุภา",
      url: "https://www.facebook.com/patjurapaisuzu/?locale=th_TH",
    },
    tiktok: {
      name: "TikTok",
      handle: "@isuzupat • รีวิวผลงาน",
      url: "https://www.tiktok.com/@isuzupat",
    },
    youtube: {
      name: "YouTube",
      handle: "ช่อง อีซูซุbyภัทร์จารุภา",
      url: "https://www.youtube.com/channel/UCBFMv6e6ejMTei-cdaPKreg",
    },
    line: {
      name: "LINE",
      handle: "แอดไลน์ขอใบเสนอราคา",
      url: "#", // ใส่ลิงก์ LINE จริงที่นี่ เช่น "https://line.me/ti/p/~yourlineid"
    },
  },

  // บริการหลัก (แสดงแบบ Bento 2x2)
  services: [
    {
      icon: "car",
      title: "รถกระบะ & SUV ป้ายแดง",
      desc: "ISUZU D-Max, Mu-X ทุกรุ่น พร้อมโปรโมชันล่าสุด",
    },
    {
      icon: "truck",
      title: "รถบรรทุก ISUZU ป้ายแดง",
      desc: "4 ล้อ (NLR), 6 ล้อ, 10 ล้อ และรถหัวลาก",
    },
    {
      icon: "wrench",
      title: "รับต่อตัวถังทุกประเภท",
      desc: "รถสไลด์ออน, ตู้ทึบ, ตู้เย็น, ลิฟท์ท้าย, รถเครน",
    },
    {
      icon: "shield",
      title: "เซ็ตช่วงล่างพร้อมใช้งาน",
      desc: "ออกแบบและติดตั้งตามลักษณะงานจริง",
    },
  ],

  footerNote: "© อีซูซุ by ภัทร์ จารุภา • โชว์รูมอีซูซุสงวนไทยกรุงเทพ สาขาพระราม 2",
};
