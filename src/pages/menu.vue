<template>
  <div class="min-h-screen bg-[#f9f9f9] font-sans">

    <!-- HEADER -->
    <header
      class="w-full bg-cover bg-center bg-no-repeat"
      :style="{ backgroundImage: `url(/img/bg-pink.png)` }"
    >
      <div class="flex justify-between absolute top-5 left-5 w-[90%]">
        <img class="my-auto w-[150px] md:w-[388px]" src="/img/menu01.png" alt="Welcome" />

        <div class="flex flex-col text-right my-auto leading-[43px] md:leading-[75px]">
        <span class="time-text">
          {{ time }}
        </span>

        <span class="date-text">
          {{ date }}
        </span>
      </div>
      </div>

      <div class="h-[233px] md:h-[386px]"></div>
    </header>

    <!-- MAIN CONTENT -->
    <main class="relative px-4 pt-12 pb-20">
      <div class="flex flex-col gap-4">

        <!-- Row 1 -->
        <div class="flex gap-4">
          <MenuCardInline
            title="เริ่มงาน"
            subtitle="Check-in ก่อนเริ่มงาน"
            icon="fa-camera"
            image="/img/menu_1.png"
            link="/checkin"
          />

          <MenuCardInline
            title="ระหว่างวัน"
            subtitle="Check-in ระหว่างวัน กรณีเปลี่ยนสถานที่ทำงาน"
            icon="fa-camera"
            image="/img/menu_2.png"
            link="#"
            imgWidth="65%"
          />
        </div>

        <!-- Row 2 -->
        <div class="flex gap-4">
          <MenuCardInline
            title="บันทึกการทำงาน"
            subtitle="บันทึกรายละเอียดการทำงานประจำวัน"
            image="/img/menu_3.png"
            link="/manage-task"
            imgWidth="70%"
          />

          <MenuCardInline
            title="เลิกงาน"
            subtitle="Check-out หลังเลิกงาน"
            icon="fa-camera"
            image="/img/menu_4.png"
            imageClass="relative -top-2"
            link="/checkin"
          />
        </div>

        <!-- Row 3 -->
        <div class="flex gap-4">
          <MenuCardInline
            title="TimeLine"
            subtitle="สรุป Timeline ของตัวเองในแต่ละวัน"
            image="/img/menu_5.png"
          />

          <MenuCardInline
            title="รายงาน"
            subtitle="รายงานบันทึกการทำงานตามช่วงเวลา"
            image="/img/menu_6.png"
            imgWidth="80%"
          />
        </div>

      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"

// เวลา
const time = ref("")
const date = ref("")

onMounted(() => {
  const now = new Date()

  time.value = now.toLocaleTimeString("th-TH", { hour12: false })
  date.value = now.toLocaleDateString("th-TH", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
})
</script>

<!-- INLINE COMPONENT -->
<script>
export default {
  components: {
    MenuCardInline: {
      props: {
        title: String,
        subtitle: String,
        image: String,
        icon: String,
        link: String,
        imgWidth: {
          type: String,
          default: "100%",
        },
        imageClass: {
          type: String,
          default: "",
        },
      },
      template: `
        <a :href="link" class="block w-full">
          <div class='rounded-xl shadow-md overflow-hidden hover:-translate-y-1 transition'>

            <div class='flex flex-col justify-between p-4 min-h-[120px]'>
              <div class='flex justify-between leading-9'>
                <span class='font-semibold text-gray-800 text-[18px]'>{{ title }}</span>

                <div v-if="icon"
                     class='flex items-center justify-center bg-pink-500 text-white w-10 h-10 rounded-full'>
                  <i :class="'fa-solid ' + icon"></i>
                </div>
              </div>

              <span class='text-gray-600 text-[12px] leading-5'>{{ subtitle }}</span>
            </div>

            <div class='w-full flex justify-center'>
              <img
                :src="image"
                :style="{ width: imgWidth }"
                :class="imageClass"
                class="mx-auto"
              />
            </div>

          </div>
        </a>
      `,
    }
  }
}
</script>

<style scoped>
* {
  font-family: "Tahoma", sans-serif;
}

.time-text, .date-text {
  color: white !important;      /* สีขาว */
  display: block;               /* บังคับให้จัด margin ได้ */
  
  /* ปรับตำแหน่ง */
  margin-top: -4px;
  margin-bottom: px;
  margin-left: 0;
  margin-right: 0;

  /* ปรับขนาด */
  font-size: 30px;              /* เวลาใหญ่ */
}

.time-text {
  font-size: 40px !important;   /* ขนาดเวลาใหญ่กว่าวันที่ */
}

.date-text {
  font-size: 15px !important;   /* ขนาดวันที่ */
}
</style>
