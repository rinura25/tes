<script setup>
// Gallery items — replace the `color` with actual `img` src once you have photos from @yapata_official
const categories = ['Semua', 'Santri', 'Fasilitas', 'Kegiatan', 'Wisuda']
const activeCategory = ref('Semua')

import { ref, computed } from 'vue'

const galleryItems = [
  { id: 1, label: 'Kegiatan Tahfidz', category: 'Santri', color: 'bg-primary-700' },
  { id: 2, label: 'Masjid Pesantren', category: 'Fasilitas', color: 'bg-primary-600' },
  { id: 3, label: 'Pengajian Rutin', category: 'Kegiatan', color: 'bg-primary-800' },
  { id: 4, label: 'Asrama Putra', category: 'Fasilitas', color: 'bg-primary-500' },
  { id: 5, label: 'Wisuda Santri', category: 'Wisuda', color: 'bg-primary-700' },
  { id: 6, label: 'Shalat Berjamaah', category: 'Kegiatan', color: 'bg-primary-600' },
  { id: 7, label: 'Kajian Kitab', category: 'Santri', color: 'bg-primary-800' },
  { id: 8, label: 'Aula Ta\'lim', category: 'Fasilitas', color: 'bg-primary-700' },
  { id: 9, label: 'Wisuda 2024', category: 'Wisuda', color: 'bg-primary-600' },
  { id: 10, label: 'Santri Putri', category: 'Santri', color: 'bg-primary-500' },
  { id: 11, label: 'Kegiatan Ramadhan', category: 'Kegiatan', color: 'bg-primary-700' },
  { id: 12, label: 'Asrama Putri', category: 'Fasilitas', color: 'bg-primary-800' },
]

const filteredItems = computed(() =>
  activeCategory.value === 'Semua'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory.value)
)
</script>

<template>
  <!-- Header -->
  <section class="pt-24 pb-16 bg-primary-900 islamic-pattern relative overflow-hidden">
    <div class="absolute inset-0 bg-primary-900/85"></div>
    <div class="relative z-10 max-w-4xl mx-auto px-4 text-center">
      <p class="text-gold-400 font-semibold text-sm uppercase tracking-wider mb-3">Dokumentasi</p>
      <h1 class="text-4xl md:text-5xl font-extrabold text-white mb-4">Galeri</h1>
      <p class="text-primary-200 text-lg">
        Sekilas kehidupan dan kegiatan di Pondok Pesantren An-Nur Padang.
        Ikuti kami di
        <a
          href="https://www.instagram.com/yapata_official"
          target="_blank"
          rel="noopener noreferrer"
          class="text-gold-400 hover:underline font-semibold"
        >@yapata_official</a>
      </p>
    </div>
  </section>

  <!-- Filter tabs -->
  <section class="bg-white sticky top-16 z-30 border-b border-gray-100 shadow-sm">
    <div class="max-w-6xl mx-auto px-4">
      <div class="flex gap-1 overflow-x-auto py-3 scrollbar-none">
        <button
          v-for="cat in categories"
          :key="cat"
          :class="[
            'px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all',
            activeCategory === cat
              ? 'bg-primary-600 text-white shadow'
              : 'text-gray-600 hover:bg-gray-100'
          ]"
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>
    </div>
  </section>

  <!-- Gallery grid -->
  <section class="py-12 bg-gray-50 min-h-[60vh]">
    <div class="max-w-6xl mx-auto px-4">
      <Transition name="fade" mode="out-in">
        <div :key="activeCategory" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <div
            v-for="item in filteredItems"
            :key="item.id"
            :class="['aspect-square rounded-2xl flex items-end p-4 cursor-pointer hover:opacity-90 transition-all hover:scale-[1.02]', item.color]"
          >
            <span class="text-white/90 text-sm font-medium bg-black/30 px-3 py-1 rounded-full">
              {{ item.label }}
            </span>
          </div>
        </div>
      </Transition>
    </div>
  </section>

  <!-- Instagram CTA -->
  <section class="py-14 bg-white border-t border-gray-100">
    <div class="max-w-xl mx-auto px-4 text-center">
      <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center">
        <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      </div>
      <h3 class="text-2xl font-bold text-gray-900 mb-2">Ikuti Kami di Instagram</h3>
      <p class="text-gray-500 mb-6">Dapatkan update terbaru kegiatan santri dan pesantren melalui akun Instagram kami.</p>
      <a
        href="https://www.instagram.com/yapata_official"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white font-bold rounded-xl hover:opacity-90 transition-opacity shadow-lg"
      >
        @yapata_official
      </a>
    </div>
  </section>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
