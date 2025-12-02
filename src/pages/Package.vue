<template>
  <div class="min-h-screen bg-[#f9f9f9] pb-32">

    <!-- HEADER -->
    <header
      class="relative w-full min-h-[40px] pb-[55px] rounded-b-[30px]
             bg-gradient-to-b from-[#ffe6ea] to-white 
             bg-[url('/img/bg-pink.png')] bg-no-repeat bg-cover bg-right"
    >
      <div class="flex justify-between items-center w-[90%] mx-auto -mt-5">
        <a
          href="/register"
          class="inline-flex items-center px-4 py-2 bg-white/50 rounded-xl shadow-sm"
        >
          <i class="fa-solid fa-angle-left text-lg"></i>
        </a>

        <div class="flex flex-col text-right">
          <span class="text-sm text-slate-600">Register</span>
          <span class="text-xl font-bold">KwunjAI</span>
        </div>
      </div>

      <div class="flex items-center justify-between w-[90%] mx-auto mt-3">
        <div class="flex flex-col">
          <h1 class="text-3xl font-bold">เลือกแพ็กเกจ</h1>
          <p class="text-sm text-slate-600 -mt-1">เลือกแพ็กเกจให้เหมาะกับจำนวนพนักงานของคุณ</p>
        </div>

        <img src="/img/aiv6.png" class="w-28 h-28 object-contain" alt="">
      </div>
    </header>

    <!-- จำนวนพนักงาน -->
    <main class="-mt-10 px-4">
      <section
        class="relative bg-white shadow-[0_0_30px_rgba(82,63,105,0.05)]
               w-[90%] left-1/2 -translate-x-1/2 rounded-2xl h-[150px] 
               z-10 -top-[65px] p-5"
      >
        <label class="block font-medium text-[20px] text-[#3a3a3a] mb-[5px]">
          จำนวนพนักงาน
        </label>

        <div class="relative mt-2">
          <i class="fa-solid fa-user absolute right-[15px] top-[25%] text-[20px] opacity-50 pointer-events-none"></i>

          <input
            v-model.number="empCount"
            type="number"
            min="0"
            max="1000"
            class="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-4 pr-10 text-base
                   outline-none focus:border-pink-400 focus:bg-white focus:ring-2 focus:ring-pink-100"
          />
        </div>

        <p class="mt-1 text-xs text-slate-500">
          กำหนดได้ตั้งแต่ 0–1000 คน (สามารถเปลี่ยนได้ภายหลัง)
        </p>
      </section>
    </main>

    <!-- INTRO -->
    <section class="mt-6 px-4">
      <h3 class="text-lg font-medium text-slate-800">กรุณาเลือก Package</h3>
      <p class="text-sm text-slate-500">
        จำนวนพนักงาน และ Package สามารถเปลี่ยนแปลงได้ภายหลัง
      </p>
    </section>

    <!-- PACKAGE LIST -->
    <section class="mt-4 px-4 space-y-6">

      <!-- Free -->
      <article
        class="rounded-2xl p-4 shadow bg-cover bg-right"
        :style="{ backgroundImage: 'url(/img/bg-sky.png)' }"
      >
        <div class="flex justify-between items-center gap-4">
          <img src="/img/free.png" class="w-28 h-28 object-contain" alt="">

          <div class="flex flex-col items-end gap-1">
            <span class="text-base font-semibold text-sky-700">ฟรี / ทดลองใช้</span>
            <span class="text-sm text-slate-700">ใช้งานได้ไม่เกิน 5 คน</span>
            <span class="text-sm text-slate-700">สำหรับองค์กรขนาดเล็ก</span>
            <span class="text-sm text-slate-700">หรือต้องการทดลองใช้งาน</span>

            <a
              href="/confirm"
              class="inline-flex items-center gap-2 bg-sky-100 px-4 py-1.5 text-sm font-medium text-sky-700 rounded-full mt-1"
            >
              เลือก <i class="fa-solid fa-angle-right text-xs"></i>
            </a>
          </div>
        </div>
      </article>

      <!-- Standard -->
      <article
        class="rounded-2xl p-4 shadow bg-cover bg-right"
        :style="{ backgroundImage: 'url(/img/bg-blue.png)' }"
      >
        <div class="flex justify-between items-center gap-4">
          <img src="/img/standard.png" class="w-28 h-28 object-contain" alt="">

          <div class="flex flex-col items-end gap-1">
            <span class="text-base font-semibold text-blue-600">ระบบบันทึก</span>
            <span class="text-base font-semibold text-blue-600">เวลาทำงาน</span>
            <span class="text-sm text-slate-700">ค่าบริการ 50 บาท/คน/เดือน</span>

            <p v-if="standardPrice > 0" class="text-sm font-semibold text-blue-700 mt-1">
              ประมาณ {{ standardPrice.toLocaleString('th-TH') }} บาท/เดือน
            </p>

            <a
              href="/confirm"
              class="inline-flex items-center gap-2 bg-blue-100 px-4 py-1.5 text-sm font-medium text-blue-700 rounded-full mt-1"
            >
              เลือก <i class="fa-solid fa-angle-right text-xs"></i>
            </a>
          </div>
        </div>
      </article>

      <!-- Advance -->
      <article
        class="rounded-2xl p-4 shadow bg-cover bg-right"
        :style="{ backgroundImage: 'url(/img/bg-purple.png)' }"
      >
        <div class="flex justify-between items-center gap-4">
          <img src="/img/advance.png" class="w-28 h-28 object-contain" alt="">

          <div class="flex flex-col items-end gap-1">
            <span class="text-base font-semibold text-purple-600">ระบบบันทึก</span>
            <span class="text-base font-semibold text-purple-600">เวลาทำงาน + ใบลา</span>
            <span class="text-sm text-slate-700">ค่าบริการ 60 บาท/คน/เดือน</span>

            <p v-if="advancePrice > 0" class="text-sm font-semibold text-purple-700 mt-1">
              ประมาณ {{ advancePrice.toLocaleString('th-TH') }} บาท/เดือน
            </p>

            <a
              href="/confirm"
              class="inline-flex items-center gap-2 bg-purple-100 px-4 py-1.5 text-sm font-medium text-purple-700 rounded-full mt-1"
            >
              เลือก <i class="fa-solid fa-angle-right text-xs"></i>
            </a>
          </div>
        </div>
      </article>

    </section>

    <!-- FOOTER BUTTON -->
    <footer class="fixed inset-x-0 bottom-0">
      <div
        class="flex justify-center py-3 bg-cover bg-right rounded-t-[3rem]"
        :style="{ backgroundImage: 'url(/img/bg-pink.png)' }"
      >
        <button
          class="flex items-center gap-2 text-sm font-medium text-white"
          @click="openPopup"
        >
          อ่านรายละเอียดค่าบริการที่นี่
        </button>
      </div>
    </footer>

    <!-- POPUP -->
    <transition name="fade">
      <div
        v-if="isPopupVisible"
        class="fixed inset-0 bg-black/40 z-50 flex items-center justify-center"
      >
        <div class="relative bg-white rounded-2xl p-6 text-center max-w-md w-[90%] shadow-lg">
          <button
            class="absolute top-4 right-4 w-9 h-9 bg-pink-500 text-white rounded-full flex items-center justify-center"
            @click="closePopup"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>

          <h2 class="text-lg font-semibold text-slate-800 mb-3">
            รายละเอียดค่าบริการ
          </h2>

          <p class="text-sm text-slate-600 leading-relaxed">
            แพ็กเกจ Standard:
            <span class="font-semibold text-blue-600">50 บาท/คน/เดือน</span><br />
            แพ็กเกจ Advance:
            <span class="font-semibold text-purple-600">60 บาท/คน/เดือน</span><br />
            ระบบจะคำนวณตามจำนวนพนักงานที่คุณระบุด้านบน
          </p>
        </div>
      </div>
    </transition>

  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const empCount = ref(0)
const isPopupVisible = ref(false)

const standardPrice = computed(() =>
  empCount.value > 0 ? empCount.value * 50 : 0
)
const advancePrice = computed(() =>
  empCount.value > 0 ? empCount.value * 60 : 0
)

watch(empCount, val => {
  let num = Number(val)
  if (isNaN(num) || val === '') num = 0
  if (num < 0) num = 0
  if (num > 1000) num = 1000
  empCount.value = num
})

const openPopup = () => (isPopupVisible.value = true)
const closePopup = () => (isPopupVisible.value = false)
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
