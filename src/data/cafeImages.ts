export const cafeImages = {
  hero: {
    src: '/images/cafe/01-hero-khong-gian-xanh-nhin-ra-vuon.png',
    alt: 'Không gian xanh nhìn ra vườn tại Vườn Trống Sân',
  },
  overview: {
    src: '/images/cafe/02-toan-canh-trung-tam-quan-cafe.png',
    alt: 'Toàn cảnh trung tâm quán cafe Vườn Trống Sân',
  },
  indoor: {
    src: '/images/cafe/03-khu-trong-nha-ban-ghe-may-sofa.png',
    alt: 'Khu trong nhà với bàn ghế mây và sofa',
  },
  woodCorner: {
    src: '/images/cafe/04-tuong-go-cay-xanh-goc-ngoi.png',
    alt: 'Góc ngồi cạnh tường gỗ và cây xanh',
  },
  privateGarden: {
    src: '/images/cafe/05-goc-rieng-tu-san-vuon-tuong-da.png',
    alt: 'Góc riêng tư sân vườn cạnh tường đá',
  },
  nostalgicWall: {
    src: '/images/cafe/06-tuong-da-decor-bao-co.png',
    alt: 'Tường đá decor báo và cờ hoài niệm',
  },
  patio: {
    src: '/images/cafe/07-patio-cay-xanh-san-do.png',
    alt: 'Khu patio cây xanh với sàn đỏ',
  },
  redMirror: {
    src: '/images/cafe/08-guong-do-industrial-cafe.png',
    alt: 'Gương đỏ phong cách industrial trong quán cafe',
  },
  entrance: {
    src: '/images/cafe/09-loi-vao-san-go-cay-xanh.png',
    alt: 'Lối vào sân gỗ với cây xanh',
  },
  benchCorner: {
    src: '/images/cafe/10-goc-bang-dai-cushion-ngoai-troi.png',
    alt: 'Góc băng dài cushion ngoài trời',
  },
};

export const galleryImages = [
  {
    ...cafeImages.overview,
    caption: 'Không gian trung tâm',
    className: 'is-large',
  },
  {
    ...cafeImages.privateGarden,
    caption: 'Góc ngồi chậm',
  },
  {
    ...cafeImages.woodCorner,
    caption: 'Tường gỗ và cây xanh',
  },
  {
    ...cafeImages.indoor,
    caption: 'Khu trong nhà',
  },
  {
    ...cafeImages.nostalgicWall,
    caption: 'Tường đá hoài niệm',
  },
  {
    ...cafeImages.patio,
    caption: 'Góc sân vườn',
  },
];
