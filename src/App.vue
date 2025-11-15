<script setup lang="ts">
import { ref } from 'vue'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu'

import { Icon } from '@iconify/vue'

const iconColor = ref('#FF0000')
</script>

<template>
  <main>
    <!-- Navbar -->
    <nav class="relative h-16 border-b bg-muted/40 flex justify-between px-6 items-center">
      <!-- Buscador -->
      <form class="w-full max-w-96 relative flex items-center">
        <Input class="w-full pl-10 pr-10 bg-background" placeholder="Buscar..." />
        <Icon
          icon="mdi:close"
          class="absolute left-2 top-1/2 -translate-y-1/2 cursor-pointer"
          width="20"
          height="20"
          :color="iconColor"
        />
        <Icon
          icon="mdi:magnify"
          class="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
          width="20"
          height="20"
          :color="iconColor"
        />
      </form>

      <!-- Avatar Dropdown -->
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Avatar class="w-8 h-8 rounded-full bg-amber-400">
            <AvatarImage
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBP2HYUe8qob9CXtRc4S7L0N_iu7jFG8JN8w&s"
              alt="Jhonatan"
            />
            <AvatarFallback>JH</AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>

        <DropdownMenuContent class="absolute right-0 mt-2 w-48 rounded-md bg-white border border-gray-300 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
          <DropdownMenuLabel class="px-4 py-2 text-sm text-gray-900">Mi cuenta</DropdownMenuLabel>
          <DropdownMenuSeparator class="border-t border-gray-200" />
          <DropdownMenuItem class="px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-900">Mi Perfil</DropdownMenuItem>
          <DropdownMenuItem class="px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-900">Mis Compras</DropdownMenuItem>
          <DropdownMenuItem class="px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-900">Mi Plan</DropdownMenuItem>
          <DropdownMenuItem class="px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-900">Cerrar Sesión</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>

    <!-- Aquí se renderizan las rutas -->
    <router-view />
  </main>
</template>

<style scoped>
form svg {
  width: 20px;
  height: 20px;
}
</style>
