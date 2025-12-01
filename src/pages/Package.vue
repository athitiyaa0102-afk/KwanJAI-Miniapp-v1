<template>
  <div class="min-h-screen bg-slate-100 pb-28">
    <!-- HEADER -->
    <header
      class="relative rounded-b-[2.5rem] bg-gradient-to-br from-pink-500 to-rose-500 text-white pb-10 pt-6 shadow-md"
    >
      <div class="mx-auto flex max-w-3xl items-center justify-between px-4 md:px-8">
        <a
          href="/register"
          class="inline-flex items-center justify-center rounded-xl bg-white/15 px-4 py-2 text-sm backdrop-blur-sm transition hover:bg-white/25"
        >
          <i class="fa-solid fa-angle-left text-lg"></i>
        </a>

        <div class="flex flex-col items-end">
          <span class="text-sm uppercase tracking-wide text-white/80">Register</span>
          <span class="text-xl font-semibold">KwunjAI</span>
        </div>
      </div>

      <div class="mx-auto mt-6 flex max-w-3xl items-center justify-between px-4 md:px-8">
        <div class="flex flex-col gap-1">
          <h1 class="text-3xl font-bold tracking-tight md:text-4xl">
            เลือกแพ็กเกจ
          </h1>
          <p class="text-sm text-white/80 -mt-1">
            เลือกแพ็กเกจให้เหมาะกับจำนวนพนักงานของคุณ
          </p>
        </div>

      </div>
    </header>

    <!-- จำนวนพนักงาน -->
    <main class="-mt-10 px-4 md:px-0">
      <section class="mx-auto max-w-xl rounded-2xl bg-white px-5 py-4 shadow-md">
        <label for="empCount" class="block text-lg font-semibold text-slate-800">
          จำนวนพนักงาน
        </label>

        <div class="mt-2">
          <div class="relative">
            <span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
              <i class="fa-solid fa-user"></i>
            </span>

            <input
              id="empCount"
              v-model.number="empCount"
              type="number"
              min="0"
              max="1000"
              class="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-base outline-none transition focus:border-pink-400 focus:bg-white focus:ring-2 focus:ring-pink-100"
            />
          </div>
          <p class="mt-1 text-xs text-slate-500">
            กำหนดได้ตั้งแต่ 0–1000 คน (สามารถเปลี่ยนได้ภายหลัง)
          </p>
        </div>
      </section>

      <!-- INTRO -->
      <section class="mx-auto mt-6 max-w-xl px-1 md:px-0">
        <h3 class="text-lg font-medium text-slate-800">กรุณาเลือก Package</h3>
        <p class="mt-1 text-sm text-slate-500">
          จำนวนพนักงาน และ Package สามารถเปลี่ยนแปลงได้ภายหลัง
        </p>
      </section>

      <!-- PACKAGE LIST -->
      <section class="mx-auto mt-5 max-w-xl space-y-5 px-1 md:px-0">

        <!-- Free -->
        <article
          class="rounded-2xl bg-white/90 bg-cover bg-right px-4 py-4 shadow-sm ring-1 ring-slate-100"
          :style="{ backgroundImage: `url(${bgSky})` }"
        >
          <div class="flex items-center justify-between gap-4">
            <div class="shrink-0">
              <img :src="imgFree" alt="แพ็กเกจฟรี" class="h-28 w-28 object-contain" />
            </div>

            <div class="flex flex-1 flex-col items-end gap-1">
              <span class="text-base font-semibold text-sky-700">ฟรี / ทดลองใช้</span>
              <span class="text-sm text-slate-600">ใช้งานได้ไม่เกิน 5 คน</span>
              <span class="text-sm text-slate-600">สำหรับองค์กรขนาดเล็ก</span>
              <span class="text-sm text-slate-600">หรือต้องการทดลองใช้งาน</span>

              <div class="pt-1">
                <a
                  href="/confirm"
                  class="inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-1.5 text-sm font-medium text-sky-700 hover:bg-sky-200"
                >
                  เลือก <i class="fa-solid fa-angle-right text-xs"></i>
                </a>
              </div>
            </div>
          </div>
        </article>

        <!-- Standard -->
        <article
          class="rounded-2xl bg-white/90 bg-cover bg-right px-4 py-4 shadow-sm ring-1 ring-slate-100"
          :style="{ backgroundImage: `url(${bgBlue})` }"
        >
          <div class="flex items-center justify-between gap-4">
            <div class="shrink-0"><img :src="imgStandard" class="h-28 w-28" /></div>

            <div class="flex flex-1 flex-col items-end gap-1">
              <span class="text-base font-semibold text-blue-600">ระบบบันทึก</span>
              <span class="text-base font-semibold text-blue-600">เวลาทำงาน</span>
              <span class="text-sm text-slate-600">ค่าบริการ 50 บาท/คน/เดือน</span>

              <p v-if="standardPrice > 0" class="mt-1 text-sm font-semibold text-blue-700">
                ประมาณ {{ standardPrice.toLocaleString('th-TH') }} บาท/เดือน
              </p>

              <div class="pt-1">
                <a
                  href="/confirm"
                  class="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-200"
                >
                  เลือก <i class="fa-solid fa-angle-right text-xs"></i>
                </a>
              </div>
            </div>
          </div>
        </article>

        <!-- Advance -->
        <article
          class="rounded-2xl bg-white/90 bg-cover bg-right px-4 py-4 shadow-sm ring-1 ring-slate-100"
          :style="{ backgroundImage: `url(${bgPurple})` }"
        >
          <div class="flex items-center justify-between gap-4">
            <div class="shrink-0"><img :src="imgAdvance" class="h-28 w-28" /></div>

            <div class="flex flex-1 flex-col items-end gap-1">
              <span class="text-base font-semibold text-purple-600">ระบบบันทึก</span>
              <span class="text-base font-semibold text-purple-600">เวลาทำงาน + ใบลา</span>
              <span class="text-sm text-slate-600">ค่าบริการ 60 บาท/คน/เดือน</span>

              <p v-if="advancePrice > 0" class="mt-1 text-sm font-semibold text-purple-700">
                ประมาณ {{ advancePrice.toLocaleString('th-TH') }} บาท/เดือน
              </p>

              <div class="pt-1">
                <a
                  href="/confirm"
                  class="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-1.5 text-sm font-medium text-purple-700 hover:bg-purple-200"
                >
                  เลือก <i class="fa-solid fa-angle-right text-xs"></i>
                </a>
              </div>
            </div>
          </div>
        </article>

      </section>
    </main>

    <!-- Footer -->
    <footer class="fixed inset-x-0 bottom-0">
      <div
        class="flex items-center justify-center rounded-t-[3rem] bg-cover bg-right py-3 px-4"
        :style="{ backgroundImage: `url(${bgPink})` }"
      >
        <button
          type="button"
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
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      >
        <div class="relative w-[90%] max-w-md rounded-2xl bg-white px-6 py-6 text-center shadow-xl">
          <button
            type="button"
            class="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-pink-500 text-white shadow-sm hover:bg-pink-600"
            @click="closePopup"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>

          <h2 class="mb-3 text-lg font-semibold text-slate-800">รายละเอียดค่าบริการ</h2>
          <p class="text-sm leading-relaxed text-slate-600">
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

import imgFree from '../assets/img/free.png'
import imgStandard from '../assets/img/standard.png'
import imgAdvance from '../assets/img/advance.png'

import bgSky from '../assets/img/bg-sky.png'
import bgBlue from '../assets/img/bg-blue.png'
import bgPurple from '../assets/img/bg-purple.png'
import bgPink from '../assets/img/bg-pink.png'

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
  if (num !== val) empCount.value = num
})

const openPopup = () => (isPopupVisible.value = true)
const closePopup = () => (isPopupVisible.value = false)
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
