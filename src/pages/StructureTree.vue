<template>
  <div class="min-h-screen bg-[#f9f9f9] font-kanit">

    <!-- HEADER -->
    <header class="pt-10 pb-6 bg-gradient-to-br from-pink-400 to-rose-400 rounded-b-[40px] text-white">
      <h1 class="text-center text-xl font-bold">กำหนดโครงสร้างองค์กร</h1>

      <div class="flex justify-center pt-6">
        <img src="/img/form3.png" class="w-1/2 md:w-1/3" alt="โครงสร้างองค์กร">
      </div>
    </header>

    <!-- MAIN -->
    <main class="px-4 pt-10">
      <ul>
        <TreeNode
          v-for="(node, index) in tree"
          :key="index"
          :node="node"
          @add="addNode"
          @remove="removeNode"
          @sub="addSubNode"
        />
      </ul>
    </main>

    <!-- FOOTER -->
    <footer class="py-6 text-center">
      <RouterLink
        to="/form-structure"
        class="bg-pink-500 text-white rounded-full px-6 py-3"
      >
        เพิ่มฝ่าย / แผนก
      </RouterLink>
    </footer>

    <!-- POPUP -->
    <div
      v-if="popupVisible"
      class="fixed inset-0 bg-black/40 flex items-end"
    >
      <div class="bg-white rounded-t-[30px] w-full p-6">
        <h2 class="text-lg font-bold">จัดการฝ่ายบุคคล</h2>

        <div class="grid grid-cols-3 gap-4 mt-6">
          <button class="p-4 bg-blue-100 rounded-xl" @click="editNode">
            แก้ไข
          </button>
          <button class="p-4 bg-yellow-100 rounded-xl" @click="addSubNodePopup">
            เพิ่มย่อย
          </button>
          <button class="p-4 bg-red-100 rounded-xl" @click="confirmDelete">
            ลบ
          </button>
        </div>

        <button
          class="mt-6 text-center w-full text-pink-500"
          @click="popupVisible = false"
        >
          ปิด
        </button>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from "vue"
import Swal from "sweetalert2"

// ชุดข้อมูลตัวอย่างก่อนเชื่อม API
const tree = ref([
  {
    title: "บริษัทขวัญใจ",
    children: [
      {
        title: "ฝ่ายบุคคล",
        children: [
          { title: "นักสรรหาพนักงาน", children: [] },
          {
            title: "ผู้จัดการฝ่ายทรัพยากรบุคคล",
            children: [
              { title: "นักสรรหาพนักงาน", children: [] }
            ]
          }
        ]
      },
      {
        title: "ฝ่ายพัฒนาโปรแกรม",
        children: [
          { title: "นักสรรหาพนักงาน", children: [] }
        ]
      }
    ]
  }
])

const popupVisible = ref(false)
const selectedNode = ref(null)

const addNode = (node) => {
  node.children.push({ title: "เพิ่มแผนกใหม่", children: [] })
}

const addSubNode = (node) => {
  node.children.push({ title: "เพิ่มฝ่ายย่อย", children: [] })
}

const removeNode = (parent, index) => {
  parent.children.splice(index, 1)
}

const confirmDelete = () => {
  Swal.fire({
    icon: "warning",
    title: "ยืนยันการลบ?",
    text: "เมื่อลบแล้วจะไม่สามารถกู้คืนได้",
    showCancelButton: true,
    confirmButtonText: "ลบ",
    cancelButtonText: "ยกเลิก",
  }).then(r => {
    if (r.isConfirmed) {
      Swal.fire("ลบสำเร็จ", "", "success")
    }
  })
}

const editNode = () => {
  Swal.fire({
    title: "แก้ไขชื่อ",
    input: "text",
    inputValue: selectedNode.value?.title || "",
    confirmButtonText: "บันทึก"
  }).then(r => {
    if (r.value) selectedNode.value.title = r.value
  })
}
</script>

<style scoped>
.font-kanit {
  font-family: "Kanit", sans-serif;
}
</style>
