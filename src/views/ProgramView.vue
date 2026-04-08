<script setup>
const programs = [
  {
    icon: '📖',
    title: "Tahfidz Al-Qur'an",
    color: 'bg-emerald-50 border-emerald-200',
    accent: 'text-emerald-700',
    details: [
      'Target hafalan minimal 30 juz selama masa studi',
      'Metode talaqqi langsung dengan ustadz bersanad',
      'Murajaah (pengulangan) hafalan secara terstruktur',
      'Evaluasi hafalan mingguan dan bulanan',
      'Program tahsin (perbaikan bacaan) Al-Qur\'an',
    ],
  },
  {
    icon: '📚',
    title: 'Kajian Kitab Kuning',
    color: 'bg-amber-50 border-amber-200',
    accent: 'text-amber-700',
    details: [
      'Fiqh: Safinatun Najah, Fathul Qarib, Fathul Mu\'in',
      'Akidah: Aqidatul Awam, Umm al-Barahin',
      'Nahwu-Sharaf: Jurumiyah, Imrithi, Alfiyah',
      'Hadits: Bulughul Maram, Riyadhus Shalihin',
      'Tafsir: Tafsir Jalalain dan kitab tafsir lainnya',
    ],
  },
  {
    icon: '🌙',
    title: 'Kegiatan Harian Islami',
    color: 'bg-purple-50 border-purple-200',
    accent: 'text-purple-700',
    details: [
      'Shalat berjamaah 5 waktu di masjid',
      'Qiyamul lail (shalat malam) secara rutin',
      'Dzikir dan wirid setelah shalat',
      'Pengajian ba\'da Subuh dan Maghrib',
      'Puasa sunnah Senin-Kamis',
    ],
  },
  {
    icon: '🤲',
    title: 'Pembinaan Akhlak & Karakter',
    color: 'bg-rose-50 border-rose-200',
    accent: 'text-rose-700',
    details: [
      'Bimbingan akhlak dan adab islami setiap hari',
      'Pelatihan kepemimpinan santri',
      'Kegiatan sosial dan pengabdian masyarakat',
      'Pembinaan mental dan spiritual',
      'Program mentoring santri senior ke junior',
    ],
  },
]

const schedule = [
  { time: '03.30', activity: 'Qiyamul Lail & Shalat Tahajud' },
  { time: '04.30', activity: 'Shalat Subuh Berjamaah' },
  { time: '05.00', activity: 'Pengajian Ba\'da Subuh / Tahfidz' },
  { time: '06.30', activity: 'Mandi & Sarapan' },
  { time: '07.00', activity: 'Kegiatan Madrasah / Belajar Formal' },
  { time: '12.00', activity: 'Shalat Dzuhur Berjamaah' },
  { time: '12.30', activity: 'Istirahat & Makan Siang' },
  { time: '13.00', activity: 'Kegiatan Madrasah Sesi 2' },
  { time: '15.30', activity: 'Shalat Ashar Berjamaah' },
  { time: '16.00', activity: 'Kegiatan Ekstrakurikuler' },
  { time: '18.00', activity: 'Shalat Maghrib & Pengajian' },
  { time: '19.30', activity: 'Shalat Isya Berjamaah' },
  { time: '20.00', activity: 'Belajar Kitab Kuning / Tahfidz Malam' },
  { time: '22.00', activity: 'Istirahat Malam' },
]
</script>

<template>
  <!-- Header -->
  <section class="pt-24 pb-16 bg-primary-900 islamic-pattern relative overflow-hidden">
    <div class="absolute inset-0 bg-primary-900/85"></div>
    <div class="relative z-10 max-w-4xl mx-auto px-4 text-center">
      <p class="text-gold-400 font-semibold text-sm uppercase tracking-wider mb-3">Kurikulum</p>
      <h1 class="text-4xl md:text-5xl font-extrabold text-white mb-4">Program Pendidikan</h1>
      <p class="text-primary-200 text-lg max-w-2xl mx-auto">
        Program pendidikan komprehensif yang memadukan ilmu agama, ilmu umum, dan pembinaan karakter Islami.
      </p>
    </div>
  </section>

  <!-- Programs grid -->
  <section class="py-20 bg-white">
    <div class="max-w-6xl mx-auto px-4">
      <div class="flex flex-wrap justify-center gap-6">
        <div
          v-for="program in programs"
          :key="program.title"
          :class="['rounded-2xl border p-6 hover:-translate-y-1 transition-all hover:shadow-lg w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]', program.color]"
        >
          <div class="text-4xl mb-4">{{ program.icon }}</div>
          <h3 :class="['text-xl font-bold mb-4', program.accent]">{{ program.title }}</h3>
          <ul class="space-y-2">
            <li
              v-for="detail in program.details"
              :key="detail"
              class="flex items-start gap-2 text-sm text-gray-600"
            >
              <svg class="w-4 h-4 text-primary-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              {{ detail }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Daily schedule -->
  <section class="py-20 bg-gray-50">
    <div class="max-w-3xl mx-auto px-4">
      <div class="text-center mb-12">
        <p class="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">Rutinitas</p>
        <h2 class="text-3xl font-extrabold text-gray-900">Jadwal Harian Santri</h2>
      </div>
      <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div
          v-for="(item, index) in schedule"
          :key="item.time"
          :class="['flex items-center gap-4 px-6 py-4 border-b border-gray-50', index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50']"
        >
          <span class="text-primary-600 font-bold text-sm w-12 shrink-0">{{ item.time }}</span>
          <div class="w-px h-6 bg-primary-200 shrink-0"></div>
          <span class="text-gray-700 text-sm">{{ item.activity }}</span>
        </div>
      </div>
    </div>
  </section>

  <!-- Registration CTA -->
  <section class="py-16 bg-primary-600">
    <div class="max-w-3xl mx-auto px-4 text-center">
      <h2 class="text-3xl font-extrabold text-white mb-4">Siap Bergabung?</h2>
      <p class="text-primary-100 mb-8">
        Daftarkan putra/putri Anda sekarang. Hubungi kami untuk informasi lebih lanjut.
      </p>
      <RouterLink
        to="/kontak"
        class="inline-flex items-center gap-2 px-10 py-4 bg-gold-500 hover:bg-gold-600 text-primary-900 font-bold rounded-xl transition-all shadow-lg hover:-translate-y-0.5"
      >
        Hubungi Kami
      </RouterLink>
    </div>
  </section>
</template>
