<template>
  <div class="min-h-screen bg-slate-100 pb-20">

    <!-- HEADER -->
    <header class="px-5 py-6">
      <nav class="flex justify-between">
        <RouterLink
          to="/package"
          class="inline-flex items-center justify-center rounded-xl bg-white/80 backdrop-blur px-4 py-2 shadow-md"
          aria-label="ย้อนกลับ"
        >
          <i class="fa-solid fa-angle-left text-xl"></i>
        </RouterLink>
      </nav>
    </header>

    <!-- MAIN CONTENT -->
    <main class="px-5 space-y-6">

      <!-- Pricing Card -->
      <section
        class="bg-white rounded-3xl shadow-lg p-6 relative overflow-hidden"
      >
        <!-- Icon Circle -->
        <div class="flex justify-center -mt-12 mb-4">
          <div class="h-20 w-20 flex items-center justify-center rounded-full bg-pink-100 shadow">
            <div class="h-14 w-14 rounded-xl bg-white flex items-center justify-center shadow">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" viewBox="0 -2 24 24">
                <g fill="none" fill-rule="evenodd">
                  <rect width="24" height="24"/>
                  <rect fill="#000" opacity="0.3" x="4" y="4" width="8" height="16"/>
                  <path d="M6,18 L9,18 C9.66,18.11 10,18.44 10,19…"
                        fill="#000"/>
                </g>
              </svg>
            </div>
          </div>
        </div>

        <!-- Price Text -->
        <div class="text-center space-y-1">
          <p class="text-pink-500 text-3xl font-bold">฿500</p>
          <p class="text-gray-700 text-lg">ค่าบริการต่อเดือน</p>
          <p class="text-gray-500 text-sm">รอบบิลแรกใช้ได้ถึง 30 เมษายน 2566</p>
        </div>

        <!-- Steps -->
        <div class="mt-6 space-y-4">

          <!-- Step 1 -->
          <div class="flex space-x-3">
            <span class="text-pink-500">
              <i class="fa-solid fa-comments text-3xl"></i>
            </span>
            <p class="text-gray-700 text-sm">
              หลังจากการยืนยันข้อมูล ทีมงานจะตรวจสอบการสมัครของท่านและแจ้งผ่าน LINE @KwunjAI
            </p>
          </div>

          <!-- Step 2 -->
          <div class="flex space-x-3">
            <span class="text-pink-500">
              <i class="fa-solid fa-file-invoice text-3xl"></i>
            </span>
            <p class="text-gray-700 text-sm">
              จะมีการส่งใบเสร็จ / ใบกำกับภาษีไปทางไลน์ของท่าน
            </p>
          </div>

        </div>
      </section>

      <!-- QR Card -->
      <section class="bg-white rounded-3xl shadow-lg p-6 space-y-4">
        <h2 class="text-center text-pink-500 font-bold text-xl">QR Code โอนเงิน</h2>

        <div class="flex justify-center">
          <img
            src="https://cdn.britannica.com/17/155017-050-9AC96FC8/Example-QR-code.jpg"
            alt="QR สำหรับชำระเงิน"
            class="w-56 rounded-lg shadow"
          >
        </div>

        <!-- Upload Slip -->
        <div>
          <h3 class="text-gray-700 font-medium mb-2">Slip โอนเงินค่าบริการเดือนแรก</h3>

          <label class="block w-full">
            <input
              type="file"
              accept="image/*,application/pdf"
              @change="onFileChange"
              class="block w-full text-gray-700 bg-white border border-gray-300 rounded-lg file:px-4 file:py-2 file:border-0 file:bg-pink-500 file:text-white file:rounded-lg file:cursor-pointer"
            >
          </label>

          <p v-if="fileName" class="mt-2 text-sm text-gray-600">
            ไฟล์ที่เลือก: {{ fileName }}
          </p>
        </div>

        <!-- Confirm Button -->
        <div class="text-center pt-3">
          <RouterLink
            to="/thank"
            class="bg-pink-500 text-white w-4/5 mx-auto block py-3 rounded-xl shadow-md hover:bg-pink-600 transition"
          >
            ยืนยัน
          </RouterLink>
        </div>
      </section>

    </main>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { RouterLink } from "vue-router";

const fileName = ref("");

function onFileChange(event) {
  const file = event.target.files[0];
  fileName.value = file ? file.name : "";
}
</script>

<style scoped>
/* ปรับแต่งเพิ่มได้ตามต้องการ */
</style>
