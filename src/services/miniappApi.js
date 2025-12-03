// src/services/miniappApi.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.kwunjai.com/service/miniapp',
  // ถ้าต้องส่ง header เพิ่ม เช่น Authorization ใช้ตรงนี้ได้
  // headers: {
  //   Authorization: 'Bearer XXXXX'
  // }
});

// ดึงรายการ package
export function getPackages() {
  return api.get('/getPackage');  // = https://api.kwunjai.com/service/miniapp/getPackage
}
