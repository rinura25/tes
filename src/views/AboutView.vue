<script setup>
const leadership = [
  {
    role: 'Sesepuh',
    name: '[Nama Sesepuh]',
    desc: '[Deskripsi singkat sesepuh pesantren]',
    icon: '👳',
  },
  {
    role: 'Pengasuh',
    name: '[Nama Pengasuh]',
    desc: '[Deskripsi singkat pengasuh pesantren]',
    icon: '🎓',
  },
]

const milestones = [
  { year: 'Pendirian', desc: 'Pondok Pesantren An-Nur Padang didirikan di Tanggeung, Cianjur Regency, West Java.' },
  { year: 'Berkembang', desc: 'Jumlah santri terus bertambah, pembangunan asrama 3 lantai untuk putra dan putri.' },
  { year: 'Saat Ini', desc: 'Lebih dari 200 santri aktif mengikuti berbagai program pendidikan Islam yang terintegrasi.' },
]
</script>

<template>
  <!-- Page Header -->
  <section class="pt-24 pb-16 bg-primary-900 islamic-pattern relative overflow-hidden">
    <div class="absolute inset-0 bg-primary-900/85"></div>
    <div class="relative z-10 max-w-4xl mx-auto px-4 text-center">
      <p class="text-gold-400 font-semibold text-sm uppercase tracking-wider mb-3">Profil Pesantren</p>
      <h1 class="text-4xl md:text-5xl font-extrabold text-white mb-4">Tentang Kami</h1>
      <p class="text-primary-200 text-lg max-w-2xl mx-auto">
        Mengenal lebih dekat Pondok Pesantren An-Nur Padang, lembaga pendidikan Islam di Tanggeung, Cianjur Regency, West Java.
      </p>
    </div>
  </section>

  <!-- About content -->
  <section class="py-20 bg-white">
    <div class="max-w-6xl mx-auto px-4">
      <div class="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <h2 class="text-2xl font-extrabold text-gray-900 mb-5">Sejarah & Identitas</h2>
          <div class="space-y-4 text-gray-600 leading-relaxed">
            <p>
              <strong class="text-gray-800">Pondok Pesantren An-Nur Padang</strong> (Annuur Padang II) adalah lembaga pendidikan Islam tradisional yang bernaung di bawah Yayasan Pondok Pesantren An-Nur Padang Tanggeung (YAPATA). Pesantren ini berlokasi di Tanggeung, Cianjur Regency, West Java 43267.
            </p>
            <p>
              Sejak berdiri, pesantren ini telah menjadi pusat pendidikan Islam yang dipercaya masyarakat Tanggeung dan sekitarnya. Dengan semangat salafiyah yang tetap relevan dengan kebutuhan zaman, An-Nur Padang terus tumbuh dan berkembang menjadi lembaga pendidikan yang diminati banyak keluarga muslim.
            </p>
            <p>
              Pesantren menerima santri putra dan putri, dengan total lebih dari 200 santri aktif yang berasal dari berbagai daerah. Seluruh santri tinggal di asrama tiga lantai yang terpisah antara putra dan putri dalam lingkungan yang aman, bersih, dan penuh nilai-nilai Islami.
            </p>
          </div>
        </div>

        <div class="space-y-5">
          <div class="bg-primary-50 border border-primary-100 rounded-2xl p-6">
            <h3 class="font-bold text-primary-800 text-lg mb-3 flex items-center gap-2">
              <span class="text-2xl">📍</span> Lokasi
            </h3>
            <p class="text-gray-700 text-sm leading-relaxed">
              Tanggeung, Cianjur Regency,<br>
              West Java 43267
            </p>
          </div>

          <div class="bg-primary-50 border border-primary-100 rounded-2xl p-6">
            <h3 class="font-bold text-primary-800 text-lg mb-3 flex items-center gap-2">
              <span class="text-2xl">📋</span> Informasi Umum
            </h3>
            <ul class="space-y-2 text-sm text-gray-700">
              <li class="flex justify-between"><span class="text-gray-500">Nama Yayasan</span><span class="font-medium">YAPATA</span></li>
              <li class="flex justify-between"><span class="text-gray-500">Jenis</span><span class="font-medium">Putra & Putri</span></li>
              <li class="flex justify-between"><span class="text-gray-500">Jumlah Santri</span><span class="font-medium">200+ Santri</span></li>

              <li class="flex justify-between"><span class="text-gray-500">Kab/Kota</span><span class="font-medium">Cianjur Regency</span></li>
              <li class="flex justify-between"><span class="text-gray-500">Provinsi</span><span class="font-medium">West Java</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Leadership -->
  <!-- <section class="py-20 bg-gray-50">
    <div class="max-w-4xl mx-auto px-4">
      <div class="text-center mb-12">
        <p class="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">Kepemimpinan</p>
        <h2 class="text-3xl font-extrabold text-gray-900">Pengasuh Pesantren</h2>
      </div>
      <div class="grid md:grid-cols-2 gap-8">
        <div
          v-for="leader in leadership"
          :key="leader.name"
          class="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center"
        >
          <div class="text-6xl mb-4">{{ leader.icon }}</div>
          <p class="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-1">{{ leader.role }}</p>
          <h3 class="text-xl font-bold text-gray-900 mb-3">{{ leader.name }}</h3>
          <p class="text-gray-500 text-sm leading-relaxed">{{ leader.desc }}</p>
        </div>
      </div>
    </div>
  </section> -->

  <!-- Vision Mission -->
  <section class="py-20 bg-primary-800">
    <div class="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-10">
      <div class="bg-primary-700/60 rounded-2xl p-8 border border-primary-600">
        <h3 class="text-2xl font-bold text-white mb-4 flex items-center gap-3">
          <span class="text-3xl">🌟</span> Visi
        </h3>
        <p class="text-primary-200 leading-relaxed">
          Menjadi lembaga pendidikan Islam terdepan yang melahirkan generasi Qur'ani, berakhlakul karimah, berilmu amaliyah, dan beramal ilmiah demi kemaslahatan umat dan bangsa.
        </p>
      </div>
      <div class="bg-primary-700/60 rounded-2xl p-8 border border-primary-600">
        <h3 class="text-2xl font-bold text-white mb-4 flex items-center gap-3">
          <span class="text-3xl">🎯</span> Misi
        </h3>
        <ul class="space-y-3 text-primary-200 text-sm">
          <li class="flex items-start gap-3">
            <span class="text-gold-400 font-bold mt-0.5">01</span>
            Menyelenggarakan pendidikan Al-Qur'an dan ilmu-ilmu Islam secara komprehensif
          </li>
          <li class="flex items-start gap-3">
            <span class="text-gold-400 font-bold mt-0.5">02</span>
            Membentuk akhlakul karimah melalui keteladanan dan pembiasaan islami
          </li>
          <li class="flex items-start gap-3">
            <span class="text-gold-400 font-bold mt-0.5">03</span>
            Mengintegrasikan pendidikan agama dengan pendidikan umum secara harmonis
          </li>
          <li class="flex items-start gap-3">
            <span class="text-gold-400 font-bold mt-0.5">04</span>
            Memberdayakan santri agar mandiri dan siap berkontribusi bagi masyarakat
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
