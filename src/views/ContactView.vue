<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  phone: '',
  message: '',
})
const submitted = ref(false)

function handleSubmit() {
  if (!form.value.name || !form.value.phone || !form.value.message) return
  const text = encodeURIComponent(
    `*Pesan dari Website An-Nur Padang*\n\nNama: ${form.value.name}\nNo. HP: ${form.value.phone}\n\nPesan:\n${form.value.message}`
  )
  window.open(`https://wa.me/6285797986719?text=${text}`, '_blank')
  submitted.value = true
}

const contacts = [
  {
    icon: '📍',
    title: 'Alamat',
    lines: [
      'Tanggeung, Cianjur Regency,',
      'West Java 43267',
    ],
  },
  {
    icon: '📞',
    title: 'Telepon / WhatsApp',
    lines: ['085759107532', '(Admin)'],
  },
  {
    icon: '📸',
    title: 'Instagram',
    lines: ['@yapata_official'],
    link: 'https://www.instagram.com/yapata_official',
  },
  {
    icon: '📘',
    title: 'Facebook',
    lines: ['Pondok Pesantren An-Nur Padang II'],
    link: 'https://www.facebook.com/annurpadangII/',
  },
]
</script>

<template>
  <!-- Header -->
  <section class="pt-24 pb-16 bg-primary-900 islamic-pattern relative overflow-hidden">
    <div class="absolute inset-0 bg-primary-900/85"></div>
    <div class="relative z-10 max-w-4xl mx-auto px-4 text-center">
      <p class="text-gold-400 font-semibold text-sm uppercase tracking-wider mb-3">Hubungi Kami</p>
      <h1 class="text-4xl md:text-5xl font-extrabold text-white mb-4">Kontak</h1>
      <p class="text-primary-200 text-lg">
        Ada pertanyaan atau ingin mendaftarkan putra/putri Anda? Kami siap membantu.
      </p>
    </div>
  </section>

  <section class="py-20 bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12">

      <!-- Contact info -->
      <div>
        <h2 class="text-2xl font-bold text-gray-900 mb-8">Informasi Kontak</h2>
        <div class="space-y-5">
          <div
            v-for="contact in contacts"
            :key="contact.title"
            class="flex items-start gap-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
          >
            <span class="text-3xl">{{ contact.icon }}</span>
            <div>
              <p class="font-bold text-gray-900 mb-1">{{ contact.title }}</p>
              <template v-if="contact.link">
                <a
                  :href="contact.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-primary-600 hover:underline text-sm"
                >{{ contact.lines[0] }}</a>
              </template>
              <template v-else>
                <p v-for="line in contact.lines" :key="line" class="text-gray-600 text-sm">{{ line }}</p>
              </template>
            </div>
          </div>
        </div>

        <!-- Map placeholder -->
        <div class="mt-8 bg-primary-100 border border-primary-200 rounded-2xl overflow-hidden h-56 flex items-center justify-center">
          <a
            href="https://maps.google.com/?q=Tanggeung+Cianjur+Regency+West+Java+43267"
            target="_blank"
            rel="noopener noreferrer"
            class="flex flex-col items-center gap-2 text-primary-600 hover:text-primary-700"
          >
            <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            <span class="font-semibold text-sm">Buka di Google Maps</span>
          </a>
        </div>
      </div>

      <!-- WhatsApp form -->
      <div>
        <h2 class="text-2xl font-bold text-gray-900 mb-8">Kirim Pesan</h2>

        <div v-if="submitted" class="bg-primary-50 border border-primary-200 rounded-2xl p-8 text-center">
          <div class="text-5xl mb-4">✅</div>
          <h3 class="text-xl font-bold text-primary-800 mb-2">Pesan Terkirim!</h3>
          <p class="text-gray-600 text-sm mb-6">
            Anda diarahkan ke WhatsApp. Jika tidak terbuka otomatis, klik tombol di bawah.
          </p>
          <button
            class="px-6 py-2 bg-primary-600 text-white rounded-xl text-sm font-semibold hover:bg-primary-700 transition-colors"
            @click="submitted = false"
          >
            Kirim Pesan Lain
          </button>
        </div>

        <form v-else class="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm space-y-5" @submit.prevent="handleSubmit">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Nama Lengkap *</label>
            <input
              v-model="form.name"
              type="text"
              required
              placeholder="Masukkan nama Anda"
              class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 text-sm transition-all"
            />
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Nomor HP / WhatsApp *</label>
            <input
              v-model="form.phone"
              type="tel"
              required
              placeholder="08xxxxxxxxxx"
              class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 text-sm transition-all"
            />
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Pesan *</label>
            <textarea
              v-model="form.message"
              required
              rows="5"
              placeholder="Tuliskan pertanyaan atau keperluan Anda..."
              class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 text-sm transition-all resize-none"
            ></textarea>
          </div>
          <button
            type="submit"
            class="w-full py-3.5 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Kirim via WhatsApp
          </button>
          <p class="text-xs text-gray-400 text-center">Pesan akan dikirimkan melalui WhatsApp ke nomor pesantren.</p>
        </form>
      </div>
    </div>
  </section>
</template>
