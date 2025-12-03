<template>
  <div class="w-full h-screen flex justify-center items-start bg-slate-50">
    <div class="py-20 m-auto">
      <div class="bg-white rounded-3xl shadow-lg p-6 w-[90vw] max-w-md mx-auto">
        
        <!-- วงกลมรูป -->
        <div class="flex justify-center pt-12 px-10">
          <div class="flex items-center justify-center w-32 h-32 rounded-full bg-pink-50 shadow-md">
            <img class="w-24 h-24 object-contain" src="/img/thanks01.png?v=02" alt="img" />
          </div>
        </div>

        <!-- ตัวหนังสือ -->
        <div class="w-full text-center flex flex-col pt-8">
          <span class="font-bold text-lg text-gray-800 py-5">
            ระบบ KwunjAI ยินดีให้บริการ
          </span>

          <span class="text-gray-600 text-sm pb-10 leading-relaxed">
            ชำระเงินสำเร็จ ขอบคุณที่เลือกใช้บริการ KwunjAI ให้ดูแลระบบบันทึกการทำงานของคุณ
            สามารถเริ่มต้นใช้งานได้เลย ขอบคุณค่ะ
          </span>
        </div>

        <!-- ปุ่ม -->
        <div class="py-4 text-center">
          <button
            @click="goHome"
            class="w-80 py-3 bg-pink-500 text-white rounded-full font-semibold flex items-center justify-center gap-2 mx-auto hover:bg-pink-600 transition"
          >
            เริ่มต้นใช้งาน
            <i class="fa-solid fa-arrow-right text-white"></i>
          </button>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

const goHome = () => {
  router.push('/')
}
</script>
