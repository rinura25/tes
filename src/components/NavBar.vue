<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const isScrolled = ref(false)
const menuOpen = ref(false)

const navLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/tentang', label: 'Tentang Kami' },
  { to: '/program', label: 'Program' },
  { to: '/galeri', label: 'Galeri' },
  { to: '/kontak', label: 'Kontak' },
]

function handleScroll() {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
  <nav
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled
        ? 'bg-white shadow-md py-3'
        : 'bg-transparent py-5'
    ]"
  >
    <div class="max-w-6xl mx-auto px-4 flex items-center justify-between">
      <!-- Logo -->
      <RouterLink to="/" class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center">
          <span class="text-white font-bold text-lg">ن</span>
        </div>
        <div>
          <p :class="['font-bold text-sm leading-tight', isScrolled ? 'text-primary-700' : 'text-white']">
            Pondok Pesantren
          </p>
          <p :class="['font-extrabold text-base leading-tight', isScrolled ? 'text-primary-600' : 'text-gold-400']">
            An-Nur Padang
          </p>
        </div>
      </RouterLink>

      <!-- Desktop links -->
      <ul class="hidden md:flex items-center gap-1">
        <li v-for="link in navLinks" :key="link.to">
          <RouterLink
            :to="link.to"
            :class="[
              'px-4 py-2 rounded-lg text-sm font-semibold transition-colors',
              route.path === link.to
                ? 'bg-primary-600 text-white'
                : isScrolled
                  ? 'text-gray-700 hover:text-primary-600 hover:bg-primary-50'
                  : 'text-white hover:bg-white/20'
            ]"
          >
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>

      <!-- Mobile hamburger -->
      <button
        class="md:hidden p-2 rounded-lg"
        :class="isScrolled ? 'text-gray-700' : 'text-white'"
        @click="menuOpen = !menuOpen"
        aria-label="Toggle menu"
      >
        <svg v-if="!menuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Mobile menu -->
    <Transition name="slide">
      <div v-if="menuOpen" class="md:hidden bg-white border-t border-gray-100 shadow-lg">
        <ul class="flex flex-col py-2">
          <li v-for="link in navLinks" :key="link.to">
            <RouterLink
              :to="link.to"
              class="block px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
              :class="route.path === link.to ? 'text-primary-600 bg-primary-50' : ''"
              @click="menuOpen = false"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </div>
    </Transition>
  </nav>
</template>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.25s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
