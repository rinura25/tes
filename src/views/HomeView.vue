<script setup>
import { RouterLink } from 'vue-router'

const stats = [
  { value: '200+', label: 'Santri Aktif' },
  { value: '10+', label: 'Tahun Berdiri' },
  { value: '2', label: 'Asrama Terpisah' },
  { value: '100%', label: 'Lingkungan Islami' },
]

const programs = [
  {
    icon: '📖',
    title: "Tahfidz Al-Qur'an",
    desc: "Program hafalan Al-Qur'an dengan bimbingan ustadz berpengalaman menggunakan metode yang efektif dan menyenangkan.",
  },
  {
    icon: '🕌',
    title: 'Kajian Kitab Kuning',
    desc: 'Mempelajari berbagai kitab kuning klasik sebagai landasan keilmuan Islam yang mendalam dan komprehensif.',
  },
  {
    icon: '🤝',
    title: 'Pembinaan Akhlak',
    desc: 'Pembentukan karakter Islami melalui kegiatan harian, pembiasaan ibadah, dan bimbingan spiritual.',
  },
]

const facilities = [
  { icon: '🏠', name: 'Asrama Putra (2 Lantai)' },
  { icon: '🏠', name: 'Asrama Putri (2 Lantai)' },
  { icon: '🕌', name: 'Masjid' },
  { icon: '📚', name: 'Madrasah 1' },
  { icon: '📚', name: 'Madrasah 2' },
]

const galleryItems = [
  { color: 'bg-primary-700', label: 'Kegiatan Santri' },
  { color: 'bg-primary-600', label: 'Lingkungan Pesantren' },
  { color: 'bg-primary-800', label: 'Pengajian Rutin' },
  { color: 'bg-primary-500', label: 'Asrama' },
  { color: 'bg-primary-700', label: 'Masjid' },
  { color: 'bg-primary-600', label: 'Wisuda Santri' },
]
</script>

<template>
  <!-- Hero -->
  <section
    class="relative min-h-screen flex items-center justify-center islamic-pattern overflow-hidden"
  >
    <div
      class="absolute inset-0 bg-gradient-to-b from-primary-900/80 via-primary-800/70 to-primary-900/90"
    ></div>
    <div
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/5 pointer-events-none"
    ></div>
    <div
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-white/5 pointer-events-none"
    ></div>

    <div class="relative z-10 text-center px-4 max-w-3xl mx-auto">
      <p class="text-gold-400 font-semibold tracking-widest text-sm uppercase mb-4">
        بسم الله الرحمن الرحيم
      </p>
      <h1 class="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
        Pondok Pesantren<br />
        <span class="text-gold-400">An-Nur Padang</span>
      </h1>
      <p class="text-primary-200 text-lg md:text-xl leading-relaxed mb-8">
        Membentuk generasi Qur'ani yang berakhlak mulia, berilmu tinggi, dan bermanfaat bagi umat.
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <RouterLink
          to="/program"
          class="px-8 py-3.5 bg-gold-500 hover:bg-gold-600 text-primary-900 font-bold rounded-xl transition-all shadow-lg hover:-translate-y-0.5"
        >
          Lihat Program
        </RouterLink>
        <RouterLink
          to="/kontak"
          class="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/30 transition-all hover:-translate-y-0.5"
        >
          Daftar Sekarang
        </RouterLink>
      </div>
    </div>

    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
      <svg class="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </section>

  <!-- Stats -->
  <section class="bg-white py-14">
    <div class="max-w-5xl mx-auto px-4">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="text-center p-6 rounded-2xl bg-primary-50 border border-primary-100"
        >
          <p class="text-4xl font-extrabold text-primary-600 mb-1">{{ stat.value }}</p>
          <p class="text-sm font-medium text-gray-600">{{ stat.label }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- About summary -->
  <section class="py-20 bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
      <div>
        <p class="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">
          Tentang Kami
        </p>
        <h2 class="text-3xl md:text-4xl font-extrabold text-gray-900 mb-5 leading-tight">
          Pesantren Tradisional Dengan Semangat Modern
        </h2>
        <p class="text-gray-600 leading-relaxed mb-4">
          Pondok Pesantren An-Nur Padang adalah lembaga pendidikan Islam yang terletak di Tanggeung,
          Cianjur Regency, West Java 43267. Didirikan dengan visi mencetak generasi yang menguasai
          ilmu agama sekaligus siap menghadapi tantangan zaman.
        </p>
        <p class="text-gray-600 leading-relaxed mb-8">
          Diasuh oleh <strong>[Nama Pengasuh]</strong> dengan sesepuh
          <strong>[Nama Sesepuh]</strong>, pesantren ini telah mendidik ratusan santri putra dan
          putri dalam lingkungan yang kondusif, aman, dan penuh nilai-nilai Islam.
        </p>
        <RouterLink
          to="/tentang"
          class="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all hover:-translate-y-0.5 shadow-md"
        >
          Selengkapnya
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </RouterLink>
      </div>

      <div class="relative">
        <div class="bg-primary-600 rounded-3xl p-8 text-white shadow-2xl shadow-primary-600/30">
          <div class="text-5xl mb-4">🕌</div>
          <h3 class="text-xl font-bold mb-3">Visi Kami</h3>
          <p class="text-primary-100 leading-relaxed">
            Menjadi lembaga pendidikan Islam terdepan yang melahirkan generasi Qur'ani, berakhlakul
            karimah, berilmu amaliyah, dan beramal ilmiah demi kemaslahatan umat.
          </p>
          <div class="mt-6 pt-6 border-t border-primary-500">
            <h3 class="text-xl font-bold mb-3">Misi Kami</h3>
            <ul class="space-y-2 text-primary-100 text-sm">
              <li class="flex items-start gap-2">
                <span class="text-gold-400 mt-0.5">✓</span> Mengajarkan Al-Qur'an dan ilmu agama
                Islam
              </li>
              <li class="flex items-start gap-2">
                <span class="text-gold-400 mt-0.5">✓</span> Membentuk akhlak mulia pada setiap
                santri
              </li>
              <li class="flex items-start gap-2">
                <span class="text-gold-400 mt-0.5">✓</span> Mengintegrasikan pendidikan agama dan
                umum
              </li>
              <li class="flex items-start gap-2">
                <span class="text-gold-400 mt-0.5">✓</span> Memberdayakan santri untuk kemandirian
                hidup
              </li>
            </ul>
          </div>
        </div>
        <div
          class="absolute -top-4 -right-4 w-24 h-24 bg-gold-400 rounded-full opacity-20 blur-2xl pointer-events-none"
        ></div>
      </div>
    </div>
  </section>

  <!-- Programs -->
  <section class="py-20 bg-white">
    <div class="max-w-6xl mx-auto px-4">
      <div class="text-center mb-12">
        <p class="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">
          Keunggulan
        </p>
        <h2 class="text-3xl md:text-4xl font-extrabold text-gray-900">Program Unggulan</h2>
      </div>
      <div class="flex flex-wrap justify-center gap-6">
        <div
          v-for="program in programs"
          :key="program.title"
          class="group p-6 rounded-2xl border border-gray-100 hover:border-primary-200 hover:bg-primary-50 transition-all hover:-translate-y-1 hover:shadow-lg w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
        >
          <div class="text-4xl mb-4">{{ program.icon }}</div>
          <h3
            class="font-bold text-gray-900 text-lg mb-2 group-hover:text-primary-700 transition-colors"
          >
            {{ program.title }}
          </h3>
          <p class="text-gray-500 text-sm leading-relaxed">{{ program.desc }}</p>
        </div>
      </div>
      <div class="text-center mt-10">
        <RouterLink
          to="/program"
          class="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-semibold rounded-xl transition-all"
        >
          Lihat Semua Program
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- Facilities -->
  <section class="py-20 bg-primary-900">
    <div class="max-w-6xl mx-auto px-4">
      <div class="text-center mb-12">
        <p class="text-gold-400 font-semibold text-sm uppercase tracking-wider mb-2">Fasilitas</p>
        <h2 class="text-3xl md:text-4xl font-extrabold text-white">Sarana & Prasarana</h2>
        <p class="text-primary-300 mt-3 max-w-xl mx-auto">
          Fasilitas lengkap untuk mendukung proses belajar mengajar dan kehidupan santri
          sehari-hari.
        </p>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div
          v-for="facility in facilities"
          :key="facility.name"
          class="bg-primary-800/60 border border-primary-700 rounded-2xl p-5 text-center hover:bg-primary-700/60 transition-colors"
        >
          <div class="text-3xl mb-3">{{ facility.icon }}</div>
          <p class="text-white text-sm font-semibold">{{ facility.name }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Gallery preview -->
  <section class="py-20 bg-gray-50">
    <div class="max-w-6xl mx-auto px-4">
      <div class="text-center mb-12">
        <p class="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">Galeri</p>
        <h2 class="text-3xl md:text-4xl font-extrabold text-gray-900">Kehidupan di Pesantren</h2>
        <p class="text-gray-500 mt-3">
          Ikuti kami di Instagram
          <a
            href="https://www.instagram.com/yapata_official"
            target="_blank"
            rel="noopener noreferrer"
            class="text-primary-600 font-semibold hover:underline"
            >@yapata_official</a
          >
        </p>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div
          v-for="item in galleryItems"
          :key="item.label"
          :class="[
            'aspect-square rounded-2xl flex items-end p-4 cursor-pointer hover:opacity-90 transition-opacity',
            item.color,
          ]"
        >
          <span class="text-white/90 text-sm font-medium bg-black/30 px-3 py-1 rounded-full">
            {{ item.label }}
          </span>
        </div>
      </div>
      <div class="text-center mt-10">
        <RouterLink
          to="/galeri"
          class="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all hover:-translate-y-0.5 shadow-md"
        >
          Lihat Galeri Lengkap
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="py-20 bg-gradient-to-r from-primary-700 to-primary-600">
    <div class="max-w-3xl mx-auto px-4 text-center">
      <h2 class="text-3xl md:text-4xl font-extrabold text-white mb-4">Bergabunglah Bersama Kami</h2>
      <p class="text-primary-100 text-lg mb-8">
        Daftarkan putra/putri Anda dan jadikan mereka generasi Qur'ani yang berakhlak mulia dan
        berilmu tinggi.
      </p>
      <RouterLink
        to="/kontak"
        class="inline-flex items-center gap-2 px-10 py-4 bg-gold-500 hover:bg-gold-600 text-primary-900 font-bold text-lg rounded-xl transition-all shadow-xl hover:-translate-y-0.5"
      >
        Hubungi Kami Sekarang
      </RouterLink>
    </div>
  </section>
</template>
