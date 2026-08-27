// ĐÁP ÁN — chuoiUtils.js

export function vietHoaChuCaiDau(chuoi) {
  return chuoi.charAt(0).toUpperCase() + chuoi.slice(1);
}

export function daoNguocChuoi(chuoi) {
  return chuoi.split("").reverse().join("");
}
