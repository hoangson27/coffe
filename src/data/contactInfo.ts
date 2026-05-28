export const cafeContact = {
  address: '12 Đường Sân Vườn, Quận 3, TP.HCM',
  shortAddress: 'Quận 3, TP.HCM',
  hours: '07:00 - 22:00 hằng ngày',
  phone: '0900 000 000',
  phoneUrl: 'tel:0900000000',
  bookingUrl: 'https://m.me/vuontrongsan',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=V%C6%B0%E1%BB%9Dn%20Tr%E1%BB%91ng%20S%C3%A2n%20Qu%E1%BA%ADn%203%20TP.HCM',
  facebook: 'facebook.com/vuontrongsan',
  facebookUrl: 'https://facebook.com/vuontrongsan',
  instagram: '@vuontrongsan',
  instagramUrl: 'https://instagram.com/vuontrongsan',
};

export const contactInfo = [
  { label: 'Địa chỉ', value: cafeContact.address },
  { label: 'Giờ mở cửa', value: cafeContact.hours },
  { label: 'Hotline', value: cafeContact.phone, href: cafeContact.phoneUrl },
  { label: 'Facebook', value: cafeContact.facebook, href: cafeContact.facebookUrl },
  { label: 'Instagram', value: cafeContact.instagram, href: cafeContact.instagramUrl },
];
