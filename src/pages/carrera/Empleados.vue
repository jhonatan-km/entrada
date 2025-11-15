<template>
  <div class="min-h-screen p-6 bg-gradient-to-br from-blue-50 to-blue-100 flex justify-center items-start">
    <div class="w-full max-w-4xl bg-white rounded-xl p-8 shadow-xl">

      <h1 class="text-3xl font-bold text-blue-700 mb-8 text-center drop-shadow-sm">
        Registrar Venta
      </h1>

      <!-- Mensaje de error -->
      <div v-if="errorMsg" class="mb-4 p-3 bg-red-100 text-red-700 rounded">
        {{ errorMsg }}
      </div>

      <!-- Mensaje de éxito -->
      <div v-if="successMsg" class="mb-4 p-3 bg-green-100 text-green-700 rounded">
        {{ successMsg }}
      </div>

      <!-- Datos del Cliente -->
      <section class="mb-8">
        <h2 class="text-xl font-semibold text-blue-800 mb-4">Datos del Cliente</h2>
        <div class="grid gap-4 md:grid-cols-2">
          <div>
            <label class="block mb-1 font-medium text-gray-800">Nombre *</label>
            <input
              ref="inputNombre"
              v-model="cliente.nombre"
              type="text"
              placeholder="Nombre completo"
              class="w-full p-2 border rounded-md border-blue-300 bg-white text-gray-900 focus:ring-2 focus:ring-blue-400"
              :disabled="loading"
            />
          </div>
          <div>
            <label class="block mb-1 font-medium text-gray-800">DNI *</label>
            <input
              v-model="cliente.dni"
              type="text"
              placeholder="Documento de identidad"
              class="w-full p-2 border rounded-md border-blue-300 bg-white text-gray-900 focus:ring-2 focus:ring-blue-400"
              :disabled="loading"
            />
          </div>
          <div>
            <label class="block mb-1 font-medium text-gray-800">Teléfono *</label>
            <input
              v-model="cliente.telefono"
              type="tel"
              placeholder="Teléfono"
              class="w-full p-2 border rounded-md border-blue-300 bg-white text-gray-900 focus:ring-2 focus:ring-blue-400"
              :disabled="loading"
            />
          </div>
        </div>
      </section>

      <!-- Selección de Tipos de Entrada -->
      <section class="mb-6">
        <h2 class="text-xl font-semibold text-blue-800 mb-4">Seleccionar Tipos de Entrada</h2>
        <div class="grid gap-4 md:grid-cols-1">
          <div>
            <label class="block mb-1 font-medium text-gray-800">Tipos de Entrada *</label>
            <select
              v-model="nuevosTiposSeleccionados"
              multiple
              class="w-full p-2 border rounded-md border-blue-300 bg-white text-gray-900 focus:ring-2 focus:ring-blue-400"
              :disabled="loading"
            >
              <option v-for="tipo in tiposDisponibles" :key="tipo.id" :value="tipo">
                {{ tipo.nombre }} — S/ {{ tipo.precio.toFixed(2) }}
              </option>
            </select>
            <p class="text-sm text-gray-500 mt-1"></p>
          </div>

          <div>
            <button
              @click="agregarTiposSeleccionados"
              :disabled="!nuevosTiposSeleccionados.length || loading"
              class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 transition"
            >
              Agregar Tipos Seleccionados
            </button>
          </div>
        </div>
      </section>

      <!-- Tabla de entradas seleccionadas -->
      <section v-if="entrada.seleccionados.length" class="mb-8">
        <h3 class="font-semibold text-blue-800 mb-3">Entradas Seleccionadas</h3>
        <div class="space-y-3">
          <div
            v-for="(item, index) in entrada.seleccionados"
            :key="item.tipo.id"
            class="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200"
          >
            <div class="flex-1">
              <p class="font-medium text-gray-900">{{ item.tipo.nombre }}</p>
              <p class="text-sm text-gray-600">S/ {{ item.tipo.precio.toFixed(2) }} c/u</p>
            </div>

            <div class="flex items-center gap-2">
              <button
                @click="entrada.seleccionados[index].cantidad = Math.max(1, item.cantidad - 1)"
                class="w-8 h-8 rounded-full bg-gray-300 hover:bg-gray-400 flex items-center justify-center text-lg"
                :disabled="loading"
              >−</button>
              <input
                type="number"
                min="1"
                v-model.number="entrada.seleccionados[index].cantidad"
                class="w-16 text-center border rounded-md py-1"
                :disabled="loading"
              />
              <button
                @click="entrada.seleccionados[index].cantidad++"
                class="w-8 h-8 rounded-full bg-gray-300 hover:bg-gray-400 flex items-center justify-center text-lg"
                :disabled="loading"
              >+</button>
            </div>

            <div class="w-28 text-right font-semibold text-blue-700">
              S/ {{ (item.tipo.precio * item.cantidad).toFixed(2) }}
            </div>

            <button
              @click="entrada.seleccionados.splice(index, 1)"
              class="text-red-600 hover:text-red-800 text-sm"
              :disabled="loading"
            >
              Eliminar
            </button>
          </div>
        </div>
      </section>

      <!-- Total -->
      <div class="text-right text-2xl font-extrabold text-blue-700 mb-8">
        Total: S/ {{ total.toFixed(2) }}
      </div>

      <!-- Botón Guardar -->
      <button
        @click="guardarVenta"
        :disabled="loading || entrada.seleccionados.length === 0"
        class="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold rounded-lg shadow-lg transition"
      >
        <span v-if="loading">Guardando...</span>
        <span v-else>Registrar Venta</span>
      </button>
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

// Estado del formulario
const cliente = ref<Cliente>({ nombre: "", dni: "", telefono: "" });
const entrada = ref<{
  seleccionados: { tipo: TipoEntrada; cantidad: number }[];
}>({ seleccionados: [] });

const nuevosTiposSeleccionados = ref<TipoEntrada[]>([]);
const tipos = ref<TipoEntrada[]>([]);

const loading = ref(false);
const errorMsg = ref("");
const successMsg = ref("");

const inputNombre = ref<HTMLInputElement | null>(null);
const empleadoId = "f6c27d59-8a33-4c99-9f52-9bb6ea384689";

// Cargar tipos de entrada activos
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

onMounted(() => {
  cargarTipos();
  nextTick(() => inputNombre.value?.focus());
});

// Tipos disponibles (excluye los ya seleccionados)
const tiposDisponibles = computed(() => {
  const seleccionadosIds = entrada.value.seleccionados.map(s => s.tipo.id);
  return tipos.value.filter(t => !seleccionadosIds.includes(t.id));
});

// Agregar tipos seleccionados con cantidad = 1
function agregarTiposSeleccionados() {
  nuevosTiposSeleccionados.value.forEach(tipo => {
    entrada.value.seleccionados.push({ tipo, cantidad: 1 });
  });
  nuevosTiposSeleccionados.value = [];
}

// Total general
const total = computed(() => {
  return entrada.value.seleccionados.reduce((acc, item) => acc + item.tipo.precio * item.cantidad, 0);
});

// Guardar venta
async function guardarVenta() {
  errorMsg.value = "";
  successMsg.value = "";
  loading.value = true;

  // Validación
  if (
    !cliente.value.nombre.trim() ||
    !cliente.value.dni.trim() ||
    !cliente.value.telefono.trim() ||
    entrada.value.seleccionados.length === 0
  ) {
    errorMsg.value = "Por favor completa todos los campos obligatorios.";
    loading.value = false;
    return;
  }

  try {
    // 1. Verificar o crear empleado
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

    // 2. Buscar o insertar cliente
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

    // 3. Insertar venta
    const { data: ventaData, error: ventaErr } = await supabase
      .from("ventas")
      .insert([{
        cliente_id: clienteId,
        empleado_id: empleadoId,
        fecha_venta: new Date().toISOString(),
        total: total.value
      }])
      .select();

    if (ventaErr) throw ventaErr;
    const ventaId = ventaData[0].id;

    // 4. Insertar detalle de venta (uno por tipo)
    const detallePromises = entrada.value.seleccionados.map(item =>
      supabase.from("detalle_venta").insert([{
        venta_id: ventaId,
        tipo_entrada_id: item.tipo.id,
        cantidad: item.cantidad,
        subtotal: item.tipo.precio * item.cantidad,
      }])
    );

    const detalleResults = await Promise.all(detallePromises);
    detalleResults.forEach(r => {
      if (r.error) throw r.error;
    });

    successMsg.value = "Venta registrada con éxito.";

    // Limpiar formulario
    cliente.value = { nombre: "", dni: "", telefono: "" };
    entrada.value.seleccionados = [];
    nuevosTiposSeleccionados.value = [];
    await nextTick();
    inputNombre.value?.focus();

  } catch (error: any) {
    console.error("Error guardando venta:", error);
    errorMsg.value = error.message || "Ocurrió un error al registrar la venta.";
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
/* Opcional: mejorar scroll en select múltiple */
select[multiple] {
  height: 120px;
}
</style>
