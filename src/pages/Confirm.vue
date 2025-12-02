<!-- Updated layout: two separate white cards (scan info + QR/payment) -->
<template>
  <div class="min-h-screen bg-[url('/img/bg-pink.png')] bg-cover bg-no-repeat font-sans text-gray-800">
    <header class="px-5 py-6">
      <nav class="flex items-center justify-between" aria-label="breadcrumb">
        <div>
          <router-link to="/package" class="inline-flex items-center bg-white border border-gray-200 px-3 py-2 rounded-lg shadow-sm" aria-label="ย้อนกลับไปหน้าแพ็กเกจ">
            <i class="fa-solid fa-angle-left text-xl" aria-hidden="true"></i>
          </router-link>
        </div>
      </nav>
    </header>

    <main id="content" role="main" class="px-5 pb-8">

      <!-- Card 1: Scan & Receipt Info -->
      <section class="max-w-3xl mx-auto bg-white rounded-2xl shadow-md overflow-hidden p-6 mb-6">
        <div class="flex flex-col items-center gap-4">

          <div class="w-28 h-24 flex items-center justify-center bg-pink-50 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" width="123" height="100" viewBox="0 -2 24 24" aria-hidden="true">
              <g fill="none" fill-rule="evenodd">
                <rect x="0" y="0" width="24" height="24" />
                <rect fill="#000000" opacity="0.12" x="4" y="4" width="8" height="16" />
                <path d="M6,18 L9,18 C9.66666667,18.1143819 10,18.4477153 10,19 C10,19.5522847 9.66666667,19.8856181 9,20 L4,20 L4,15 C4,14.3333333 4.33333333,14 5,14 C5.66666667,14 6,14.3333333 6,15 L6,18 Z M18,18 L18,15 C18.1143819,14.3333333 18.4477153,14 19,14 C19.5522847,14 19.8856181,14.3333333 20,15 L20,20 L15,20 C14.3333333,20 14,19.6666667 14,19 C14,18.3333333 14.3333333,18 15,18 L18,18 Z M18,6 L15,6 C14.3333333,5.88561808 14,5.55228475 14,5 C14,4.44771525 14.3333333,4.11438192 15,4 L20,4 L20,9 C20,9.66666667 19.6666667,10 19,10 C18.3333333,10 18,9.66666667 18,9 L18,6 Z M6,6 L6,9 C5.88561808,9.66666667 5.55228475,10 5,10 C4.44771525,10 4.11438192,9.66666667 4,9 L4,4 L9,4 C9.66666667,4 10,4.33333333 10,5 C10,5.66666667 9.66666667,6 9,6 L6,6 Z" fill="#000000" fill-rule="nonzero" />
              </g>
            </svg>
          </div>

          <div class="text-center">
            <p class="text-pink-600 text-3xl font-semibold">฿500</p>
            <p class="text-gray-600 text-lg">ค่าบริการต่อเดือน</p>
            <p class="text-sm text-gray-500">รอบบิลแรกใช้ได้ถึง 30 เมษายน 2566</p>
          </div>

          <div class="w-full mt-6">
            <div class="flex gap-4 items-start">
              <div class="flex-shrink-0">
                <svg class="w-10 h-10 text-pink-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" /></svg>
              </div>
              <p class="text-gray-700">หลังจากการยืนยันข้อมูล ทีมงานจะตรวจสอบการสมัครของท่าน และทำการอนุมัติบัญชี และจะแจ้งการเริ่มใช้งานผ่านไปทาง LINE @KwunjAI</p>
            </div>

            <div class="flex gap-4 items-start mt-4">
              <div class="flex-shrink-0">
                <svg class="w-10 h-10 text-pink-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"></svg>
              </div>
              <p class="text-gray-700">จะมีการส่งใบเสร็จ / ใบกำกับภาษีไปทางไลน์ของท่าน</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Card 2: QR + Upload + Confirm -->
      <section class="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-6 mb-6">
        <div class="text-center mb-4">
          <h2 class="text-pink-600 text-lg font-semibold">QR Code โอนเงิน</h2>
        </div>

        <div class="flex flex-col items-center py-6">
          <img :src="qrSrc" alt="ตัวอย่าง QR Code สำหรับชำระเงิน" class="w-[150px] h-[150px] object-contain" loading="lazy" />
        </div>

        <section class="mt-4">
          <h3 class="text-base font-medium mb-2">Slip โอนเงินค่าบริการเดือนแรก</h3>

          <form @submit.prevent class="space-y-2">
            <label class="block">
              <input ref="fileInput" @change="onFileChange" accept="image/*,application/pdf" type="file" class="sr-only" />

              <div @click="triggerFile" class="cursor-pointer inline-flex items-center justify-center w-full max-w-md border-2 border-dashed border-gray-200 rounded-lg px-4 py-6">
                <div class="text-center">
                  <p class="text-sm text-gray-500 mb-2">{{ fileName || 'อัพโหลดไฟล์' }}</p>
                  <p class="text-xs text-gray-400">รองรับรูปภาพและ PDF</p>
                </div>
              </div>
            </label>
          </form>
        </section>

        <div class="pt-4 pb-2 text-center">
          <router-link to="/thank" class="inline-block bg-pink-600 text-white font-medium py-3 px-10 rounded-lg w-4/5 max-w-xs">ยืนยัน</router-link>
        </div>
      </section>
    </main>

    <footer class="text-center py-6 text-sm text-gray-500">
      &copy; <span>{{ year }}</span> KwunjAI
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const fileInput = ref(null)
const fileName = ref('')
const qrSrc = ref('https://cdn.britannica.com/17/155017-050-9AC96FC8/Example-QR-code.jpg')

function triggerFile () {
  fileInput.value && fileInput.value.click()
}

function onFileChange (e) {
  const f = e.target.files && e.target.files[0]
  fileName.value = f ? f.name : ''
}

const year = new Date().getFullYear()
</script>

<style scoped>
</style>