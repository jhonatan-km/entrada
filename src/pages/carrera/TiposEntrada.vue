<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-4 md:p-8 space-y-8 transition-all duration-500">

    <!-- Título del Dashboard con animación -->
    <div class="text-center space-y-2 animate-fadeIn">
      <h1 class="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
        Dashboard de Ventas
      </h1>
      <p class="text-slate-600 text-lg">Gestiona tus ventas de forma eficiente</p>
    </div>

    <!-- Estadísticas en cards con animación -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slideUp">
      <!-- Total Ventas -->
      <div class="group bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-slate-200/50">
        <div class="flex items-center justify-between mb-4">
          <div class="p-3 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
        </div>
        <h2 class="text-sm font-medium text-slate-600 mb-2 uppercase tracking-wide">Total Ventas</h2>
        <p class="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">S/ {{ totalVentas.toFixed(2) }}</p>
        <div class="mt-4 flex items-center text-sm text-green-600">
          <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clip-rule="evenodd"></path>
          </svg>
          <span>Acumulado</span>
        </div>
      </div>

      <!-- Clientes Agregados -->
      <div class="group bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-slate-200/50">
        <div class="flex items-center justify-between mb-4">
          <div class="p-3 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
            </svg>
          </div>
        </div>
        <h2 class="text-sm font-medium text-slate-600 mb-2 uppercase tracking-wide">Clientes Agregados</h2>
        <p class="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">{{ clientes.length }}</p>
        <div class="mt-4 flex items-center text-sm text-blue-600">
          <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"></path>
          </svg>
          <span>Registrados</span>
        </div>
      </div>

      <!-- Reportes: Número de ventas -->
      <div class="group bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-slate-200/50">
        <div class="flex items-center justify-between mb-4">
          <div class="p-3 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
            </svg>
          </div>
        </div>
        <h2 class="text-sm font-medium text-slate-600 mb-2 uppercase tracking-wide">Ventas Registradas</h2>
        <p class="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{{ ventas.length }}</p>
        <div class="mt-4 flex items-center text-sm text-purple-600">
          <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"></path>
          </svg>
          <span>Totales</span>
        </div>
      </div>
    </div>
    <button
        @click="$router.push('/empleados')"
        class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded mb-6"
      >
        Ver lista de registros
      </button>

    <!-- Botón para mostrar/ocultar formulario -->
    <div class="flex justify-center animate-fadeIn">
      <button
        @click="toggleForm"
        class="group relative px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
      >
        <span class="relative z-10 flex items-center gap-2">
          <svg v-if="!showForm" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
          </svg>
          <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
          {{ showForm ? "Cerrar Formulario" : "Agregar Nueva Venta" }}
        </span>
        <div class="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
      </button>
    </div>


    <!-- Modal del Formulario con animación mejorada -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="showForm"
        class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        @click.self="toggleForm"
      >
        <transition
          enter-active-class="transition-all duration-300 ease-out"
          enter-from-class="opacity-0 scale-95 translate-y-4"
          enter-to-class="opacity-100 scale-100 translate-y-0"
          leave-active-class="transition-all duration-200 ease-in"
          leave-from-class="opacity-100 scale-100 translate-y-0"
          leave-to-class="opacity-0 scale-95 translate-y-4"
        >
          <div v-if="showForm" class="bg-white rounded-3xl p-8 shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <!-- Header del modal -->
            <div class="flex justify-between items-center mb-8 pb-6 border-b border-slate-200">
              <div>
                <h2 class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Registrar Nueva Venta
                </h2>
                <p class="text-slate-500 mt-1">Complete los datos del cliente y la venta</p>
              </div>
              <button
                @click="toggleForm"
                class="p-2 hover:bg-slate-100 rounded-xl transition-all duration-200 group"
              >
                <svg class="w-6 h-6 text-slate-400 group-hover:text-slate-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>

            <!-- Mensajes con animación -->
            <transition
              enter-active-class="transition-all duration-300 ease-out"
              enter-from-class="opacity-0 -translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition-all duration-200 ease-in"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 -translate-y-2"
            >
              <div v-if="errorMsg" class="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg flex items-start gap-3">
                <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path>
                </svg>
                <span>{{ errorMsg }}</span>
              </div>
            </transition>

            <transition
              enter-active-class="transition-all duration-300 ease-out"
              enter-from-class="opacity-0 -translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition-all duration-200 ease-in"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 -translate-y-2"
            >
              <div v-if="successMsg" class="mb-6 p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded-lg flex items-start gap-3">
                <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                <span>{{ successMsg }}</span>
              </div>
            </transition>

            <!-- Datos del Cliente -->
            <section class="mb-8">
              <div class="flex items-center gap-3 mb-6">
                <div class="p-2 bg-blue-100 rounded-lg">
                  <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                  </svg>
                </div>
                <h3 class="text-xl font-semibold text-slate-800">Datos del Cliente</h3>
              </div>
              <div class="grid gap-6 md:grid-cols-2">
                <div class="space-y-2">
                  <label class="block text-sm font-medium text-slate-700">Nombre Completo *</label>
                  <div class="relative">
                    <input
                      ref="inputNombre"
                      v-model="cliente.nombre"
                      type="text"
                      placeholder=" Juan Pérez García"
                      class="w-full px-4 py-3 border-2 border-slate-200 rounded-xl bg-white text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                      :disabled="loading"
                    />
                  </div>
                </div>
                <div class="space-y-2">
                  <label class="block text-sm font-medium text-slate-700">DNI *</label>
                  <div class="relative">
                    <input
                      v-model="cliente.dni"
                      type="text"
                      placeholder=" 12345678"
                      class="w-full px-4 py-3 border-2 border-slate-200 rounded-xl bg-white text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                      :disabled="loading"
                    />
                  </div>
                </div>
                <div class="md:col-span-2 space-y-2">
                  <label class="block text-sm font-medium text-slate-700">Teléfono *</label>
                  <div class="relative">
                    <input
                      v-model="cliente.telefono"
                      type="tel"
                      placeholder=" 999 888 777"
                      class="w-full px-4 py-3 border-2 border-slate-200 rounded-xl bg-white text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                      :disabled="loading"
                    />
                  </div>
                </div>
              </div>
            </section>

            <!-- Detalle de la Venta -->
            <section class="mb-8">
              <div class="flex items-center gap-3 mb-6">
                <div class="p-2 bg-purple-100 rounded-lg">
                  <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                </div>
                <h3 class="text-xl font-semibold text-slate-800">Detalle de la Venta</h3>
              </div>
              <div class="grid gap-6 md:grid-cols-2">
                <div class="space-y-2">
                  <label class="block text-sm font-medium text-slate-700">Tipo de Entrada *</label>
                  <select
                    v-model="entrada.tipoSeleccionado"
                    class="w-full px-4 py-3 border-2 border-slate-200 rounded-xl bg-white text-slate-900 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-200 outline-none cursor-pointer"
                    :disabled="loading"
                  >
                    <option value="" disabled>Seleccione un tipo de entrada</option>
                    <option v-for="tipo in tipos" :key="tipo.id" :value="tipo">
                      {{ tipo.nombre }} — S/ {{ tipo.precio.toFixed(2) }}
                    </option>
                  </select>
                </div>
                <div class="space-y-2">
                  <label class="block text-sm font-medium text-slate-700">Cantidad *</label>
                  <input
                    type="number"
                    min="1"
                    v-model.number="entrada.cantidad"
                    class="w-full px-4 py-3 border-2 border-slate-200 rounded-xl bg-white text-slate-900 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-200 outline-none"
                    :disabled="loading"
                  />
                </div>
              </div>
              <transition
                enter-active-class="transition-all duration-300 ease-out"
                enter-from-class="opacity-0 translate-y-2"
                enter-to-class="opacity-100 translate-y-0"
              >
                <div v-if="entrada.tipoSeleccionado" class="mt-6 p-4 bg-purple-50 rounded-xl border-2 border-purple-200">
                  <div class="flex items-center justify-between">
                    <span class="text-slate-700 font-medium">Precio unitario:</span>
                    <span class="text-2xl font-bold text-purple-600">S/ {{ entrada.tipoSeleccionado.precio.toFixed(2) }}</span>
                  </div>
                </div>
              </transition>
            </section>

            <!-- Total destacado -->
            <div class="mb-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border-2 border-blue-200">
              <div class="flex items-center justify-between">
                <span class="text-lg font-semibold text-slate-700">Total a Pagar:</span>
                <span class="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  S/ {{ total.toFixed(2) }}
                </span>
              </div>
            </div>

            <!-- Botón Guardar mejorado -->
            <button
              @click="guardarVenta"
              :disabled="loading"
              class="group relative w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-slate-300 disabled:to-slate-400 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl disabled:shadow-none transform hover:scale-[1.02] disabled:scale-100 transition-all duration-300 overflow-hidden"
            >
              <span v-if="loading" class="flex items-center justify-center gap-3">
                <svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Guardando venta...
              </span>
              <span v-else class="flex items-center justify-center gap-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                Registrar Venta
              </span>
              <div class="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </button>
          </div>
        </transition>
      </div>
    </transition>

    <!-- Tabla de ventas mejorada -->
    <div class="max-w-7xl mx-auto bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-slate-200/50 animate-slideUp">
      <div class="flex items-center justify-between mb-6 pb-6 border-b border-slate-200">
        <div class="flex items-center gap-3">
          <div class="p-2 bg-indigo-100 rounded-lg">
            <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
          </div>
          <h2 class="text-3xl font-bold text-slate-800">Lista de Registros</h2>
        </div>
        <div class="text-sm text-slate-600 bg-slate-100 px-4 py-2 rounded-lg">
          <span class="font-semibold">{{ ventas.length }}</span> registros totales
        </div>
      </div>

      <div class="overflow-x-auto rounded-xl border-2 border-slate-200 shadow-sm">
        <table class="min-w-full table-auto">
          <thead>
            <tr class="bg-gradient-to-r from-slate-50 to-slate-100">
              <th class="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">ID</th>
              <th class="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Cliente</th>
              <th class="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Empleado</th>
              <th class="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Fecha</th>
              <th class="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Tipo Entrada</th>
              <th class="px-6 py-4 text-center text-xs font-bold text-slate-700 uppercase tracking-wider">Cantidad</th>
              <th class="px-6 py-4 text-right text-xs font-bold text-slate-700 uppercase tracking-wider">Subtotal</th>
              <th class="px-6 py-4 text-right text-xs font-bold text-slate-700 uppercase tracking-wider">Total</th>
              <th class="px-6 py-4 text-center text-xs font-bold text-slate-700 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-slate-200">
            <tr
              v-for="venta in paginatedVentas"
              :key="venta.id"
              class="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200"
            >
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="text-sm font-mono font-medium text-slate-900 bg-slate-100 px-2 py-1 rounded">
                  {{ venta.id.slice(0, 8) }}...
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <div class="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {{ (venta.clientes?.nombre || 'N')[0].toUpperCase() }}
                  </div>
                  <span class="text-sm font-medium text-slate-900">{{ venta.clientes?.nombre || '-' }}</span>
                </div>
              </td>
              <td class="px-6 py-4 text-sm text-slate-700">{{ venta.empleados?.nombre || '-' }}</td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  <span class="text-sm text-slate-600">{{ formatDate(venta.fecha_venta) }}</span>
                </div>
              </td>
              <td class="px-6 py-4">
                <div v-for="d in venta.detalle_venta" :key="d.id" class="text-sm text-slate-700 mb-1 last:mb-0">
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    {{ d.tipos_entrada?.nombre || '-' }}
                  </span>
                </div>
              </td>
              <td class="px-6 py-4 text-center">
                <div v-for="d in venta.detalle_venta" :key="d.id" class="text-sm font-semibold text-slate-900 mb-1 last:mb-0">
                  {{ d.cantidad }}x
                </div>
              </td>
              <td class="px-6 py-4 text-right">
                <div v-for="d in venta.detalle_venta" :key="d.id" class="text-sm font-medium text-slate-700 mb-1 last:mb-0">
                  S/ {{ d.subtotal.toFixed(2) }}
                </div>
              </td>
              <td class="px-6 py-4 text-right">
                <span class="text-base font-bold text-green-600">S/ {{ venta.total.toFixed(2) }}</span>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center justify-center gap-2">
                  <button
                    @click="editVenta(venta)"
                    class="group relative p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-200"
                    title="Editar"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                  </button>
                  <button
                    @click="deleteVenta(venta.id)"
                    class="group relative p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200"
                    title="Eliminar"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="ventas.length === 0">
              <td colspan="9" class="px-6 py-12 text-center">
                <div class="flex flex-col items-center gap-3">
                  <div class="p-4 bg-slate-100 rounded-full">
                    <svg class="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
                    </svg>
                  </div>
                  <p class="text-slate-500 text-lg font-medium">No hay registros aún</p>
                  <p class="text-slate-400 text-sm">Comienza agregando tu primera venta</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Paginación mejorada -->
      <div class="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8 pt-6 border-t border-slate-200">
        <div class="text-sm text-slate-600">
          Mostrando <span class="font-semibold text-slate-900">{{ ((currentPage - 1) * pageSize) + 1 }}</span>
          a <span class="font-semibold text-slate-900">{{ Math.min(currentPage * pageSize, ventas.length) }}</span>
          de <span class="font-semibold text-slate-900">{{ ventas.length }}</span> registros
        </div>
        <div class="flex items-center gap-3">
          <button
            @click="prevPage"
            :disabled="currentPage === 1"
            class="group px-4 py-2 bg-white border-2 border-slate-300 hover:border-blue-500 hover:bg-blue-50 text-slate-700 hover:text-blue-600 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-slate-300 disabled:hover:text-slate-700 transition-all duration-200 flex items-center gap-2"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
            <span class="font-medium">Anterior</span>
          </button>

          <div class="flex items-center gap-2">
            <span class="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg">
              {{ currentPage }}
            </span>
            <span class="text-slate-500 font-medium">de</span>
            <span class="px-4 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl">
              {{ totalPages }}
            </span>
          </div>

          <button
            @click="nextPage"
            :disabled="currentPage === totalPages"
            class="group px-4 py-2 bg-white border-2 border-slate-300 hover:border-blue-500 hover:bg-blue-50 text-slate-700 hover:text-blue-600 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-slate-300 disabled:hover:text-slate-700 transition-all duration-200 flex items-center gap-2"
          >
            <span class="font-medium">Siguiente</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick } from "vue";
import { supabase } from "@/lib/supabaseClient";

interface Cliente {
  nombre: string;
  dni: string;
  telefono: string;
}

interface TipoEntrada {
  id: number;
  nombre: string;
  precio: number;
  descripcion?: string;
  activo?: boolean;
}

interface Venta {
  id: string;
  fecha_venta: string;
  total: number;
  clientes: { nombre: string } | null;
  empleados: { nombre: string } | null;
  detalle_venta: {
    id: number;
    cantidad: number;
    subtotal: number;
    tipos_entrada: { nombre: string } | null;
  }[];
}

// Estado
const cliente = ref<Cliente>({ nombre: "", dni: "", telefono: "" });
const entrada = ref({ tipoSeleccionado: null as TipoEntrada | null, cantidad: 1 });
const tipos = ref<TipoEntrada[]>([]);
const ventas = ref<Venta[]>([]);
const clientes = ref<Cliente[]>([]);
const loading = ref(false);
const errorMsg = ref("");
const successMsg = ref("");
const showForm = ref(false);
const inputNombre = ref<HTMLInputElement | null>(null);

// Paginación
const currentPage = ref(1);
const pageSize = 5;
const totalPages = computed(() => Math.ceil(ventas.value.length / pageSize));
const paginatedVentas = computed(() => {
  const start = (currentPage.value - 1) * pageSize;
  return ventas.value.slice(start, start + pageSize);
});

// Computados
const totalVentas = computed(() => ventas.value.reduce((acc, v) => acc + v.total, 0));
const total = computed(() => {
  if (!entrada.value.tipoSeleccionado) return 0;
  return entrada.value.tipoSeleccionado.precio * entrada.value.cantidad;
});

const empleadoId = "f6c27d59-8a33-4c99-9f52-9bb6ea384689";

// Funciones auxiliares
function toggleForm() {
  showForm.value = !showForm.value;
  if (showForm.value) {
    nextTick(() => inputNombre.value?.focus());
  }
}

function nextPage() {
  if (currentPage.value < totalPages.value) currentPage.value++;
}

function prevPage() {
  if (currentPage.value > 1) currentPage.value--;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("es-PE");
}

// Cargar datos
async function cargarTipos() {
  const { data, error } = await supabase
    .from("tipos_entrada")
    .select("*")
    .eq("activo", true)
    .order("nombre");
  if (error) {
    console.error("Error cargando tipos:", error);
    errorMsg.value = "Error cargando tipos de entrada.";
    return;
  }
  tipos.value = data || [];
}

async function cargarClientes() {
  const { data, error } = await supabase.from("clientes").select("*");
  if (error) {
    console.error("Error cargando clientes:", error);
  } else {
    clientes.value = data || [];
  }
}

async function cargarVentas() {
  const { data, error } = await supabase
    .from("ventas")
    .select(`
      id, fecha_venta, total,
      clientes(nombre),
      empleados(nombre),
      detalle_venta(id, cantidad, subtotal, tipos_entrada(nombre))
    `)
    .order("fecha_venta", { ascending: false });
  if (error) {
    console.error("Error cargando ventas:", error);
  } else {
    ventas.value = data || [];
  }
}

// Guardar venta
async function guardarVenta() {
  errorMsg.value = "";
  successMsg.value = "";
  loading.value = true;

  if (
    !cliente.value.nombre.trim() ||
    !cliente.value.dni.trim() ||
    !cliente.value.telefono.trim() ||
    !entrada.value.tipoSeleccionado ||
    entrada.value.cantidad < 1
  ) {
    errorMsg.value = "Por favor completa todos los campos obligatorios.";
    loading.value = false;
    return;
  }

  try {
    // Verificar empleado
    const { data: empleadoExistente, error: errEmpleado } = await supabase
      .from("empleados")
      .select("*")
      .eq("id", empleadoId)
      .limit(1);

    if (errEmpleado) throw errEmpleado;

    if (!empleadoExistente?.length) {
      const { error: crearEmpleadoErr } = await supabase
        .from("empleados")
        .insert([{ id: empleadoId, nombre: "Empleado" }]);
      if (crearEmpleadoErr) throw crearEmpleadoErr;
    }

    // Buscar o crear cliente
    const { data: clientesExistentes, error: errBuscar } = await supabase
      .from("clientes")
      .select("*")
      .eq("dni", cliente.value.dni)
      .limit(1);

    if (errBuscar) throw errBuscar;

    let clienteId: string;
    if (clientesExistentes?.length) {
      clienteId = clientesExistentes[0].id;
    } else {
      const nuevoCliente = {
        nombre: cliente.value.nombre,
        dni: cliente.value.dni,
        telefono: cliente.value.telefono,
        fecha_registro: new Date().toISOString(),
      };

      const { data: clienteData, error: clienteErr } = await supabase
        .from("clientes")
        .insert([nuevoCliente])
        .select();

      if (clienteErr) throw clienteErr;
      clienteId = clienteData[0].id;
    }

    // Insertar venta
    const { data: ventaData, error: ventaErr } = await supabase
      .from("ventas")
      .insert([
        {
          cliente_id: clienteId,
          empleado_id: empleadoId,
          fecha_venta: new Date().toISOString(),
          total: total.value,
        },
      ])
      .select();

    if (ventaErr) throw ventaErr;

    const ventaId = ventaData[0].id;

    // Insertar detalle de venta
    const { error: detalleErr } = await supabase.from("detalle_venta").insert([
      {
        venta_id: ventaId,
        tipo_entrada_id: entrada.value.tipoSeleccionado.id,
        cantidad: entrada.value.cantidad,
        subtotal: total.value,
      },
    ]);
    if (detalleErr) throw detalleErr;

    successMsg.value = "Venta registrada con éxito.";

    // Limpiar formulario
    cliente.value = { nombre: "", dni: "", telefono: "" };
    entrada.value.tipoSeleccionado = null;
    entrada.value.cantidad = 1;

    // Recargar datos
    await cargarVentas();
    await cargarClientes();

    await nextTick();
    inputNombre.value?.focus();

  } catch (error) {
    console.error("Error guardando venta:", error);
    errorMsg.value = "Ocurrió un error al registrar la venta. Revisa la consola.";
  } finally {
    loading.value = false;
  }
}

// Funciones de editar y eliminar (puedes implementarlas según necesites)
function editVenta(venta: Venta) {
  console.log("Editar venta:", venta);
  // Implementa la lógica de edición aquí
}

async function deleteVenta(id: string) {
  if (!confirm("¿Estás seguro de eliminar esta venta?")) return;

  try {
    const { error } = await supabase.from("ventas").delete().eq("id", id);
    if (error) throw error;

    successMsg.value = "Venta eliminada con éxito.";
    await cargarVentas();
  } catch (error) {
    console.error("Error eliminando venta:", error);
    errorMsg.value = "Error al eliminar la venta.";
  }
}

// Cargar datos al montar
onMounted(() => {
  cargarTipos();
  cargarClientes();
  cargarVentas();
});
</script>
