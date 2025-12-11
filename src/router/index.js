import { createRouter, createWebHistory } from 'vue-router'
import TrangChu from '../components/TrangChu.vue'
import ChiTietSanPham from '../components/ChiTietSanPham.vue'
import GioHang from '@/components/GioHang.vue'
import ThanhToan from '@/components/ThanhToan.vue'
import DonHang from '@/components/DonHang.vue'

const routes = [
  { path: '/', component: TrangChu, props: route => ({ keyValue: route.query.key || '' }) },
  { path: '/sanpham/:id', component: ChiTietSanPham },
  { path: '/giohang', component: GioHang},
  { path: '/thanhtoan',component: ThanhToan},
  { path: '/donhang',component: DonHang}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router