<template>
  <div class="min-h-screen p-6 bg-gradient-to-br from-blue-50 to-blue-100 flex justify-center items-start">
    <div class="w-full max-w-7xl bg-white rounded-xl p-6 shadow-xl">

      <h1 class="text-3xl font-bold text-blue-700 mb-6 text-center drop-shadow-sm">
        Lista de registros
      </h1>
      <!-- Tabla de ventas -->
      <div class="overflow-visible rounded-lg border border-gray-200 shadow-sm w-full">
        <table class="min-w-full table-auto border-collapse">
          <thead>
            <tr class="bg-blue-100 text-blue-800">
              <th class="px-4 py-2 text-left">ID</th>
              <th class="px-4 py-2 text-left">Customer</th>
              <th class="px-4 py-2 text-left">Employee</th>
              <th class="px-4 py-2 text-left">Date</th>
              <th class="px-4 py-2 text-left">Ticket Type</th>
              <th class="px-4 py-2 text-center">Qty</th>
              <th class="px-4 py-2 text-right">Subtotal (S/)</th>
              <th class="px-4 py-2 text-right">Total (S/)</th>
              <th class="px-4 py-2 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="venta in paginatedVentas"
              :key="venta.id"
              class="hover:bg-blue-50 transition-colors"
            >
              <td class="px-4 py-2 text-center font-medium text-gray-800">{{ venta.id }}</td>
              <td class="px-4 py-2 text-gray-700 break-words">{{ venta.clientes?.nombre || '-' }}</td>
              <td class="px-4 py-2 text-gray-700 break-words">{{ venta.empleados?.nombre || '-' }}</td>
              <td class="px-4 py-2 text-gray-600">{{ formatDate(venta.fecha_venta) }}</td>

              <td class="px-4 py-2 text-gray-700 break-words">
                <div v-for="d in venta.detalle_venta" :key="d.id">
                  {{ d.tipos_entrada?.nombre }}
                </div>
              </td>

              <td class="px-4 py-2 text-center text-gray-700">
                <div v-for="d in venta.detalle_venta" :key="d.id">
                  {{ d.cantidad }}
                </div>
              </td>

              <td class="px-4 py-2 text-right text-gray-700">
                <div v-for="d in venta.detalle_venta" :key="d.id">
                  {{ d.subtotal.toFixed(2) }}
                </div>
              </td>

              <td class="px-4 py-2 text-right font-semibold text-green-600">
                {{ venta.total.toFixed(2) }}
              </td>

              <td class="px-4 py-2 text-center space-x-2">
                <button
                  @click="editVenta(venta)"
                  class="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm transition"
                >
                  Edit
                </button>
                <button
                  @click="deleteVenta(venta.id)"
                  class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm transition"
                >
                  Delete
                </button>
              </td>
            </tr>

            <tr v-if="ventas.length === 0">
              <td colspan="9" class="text-center py-6 text-gray-500">
                No sales records 🐾
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div class="flex justify-center items-center gap-4 mt-6">
        <button
          @click="prevPage"
          :disabled="currentPage === 1"
          class="px-4 py-2 bg-blue-100 hover:bg-blue-200 rounded disabled:opacity-50 transition"
        >
          Previous
        </button>

        <span class="text-gray-700 font-medium">
          Page {{ currentPage }} of {{ totalPages }}
        </span>

        <button
          @click="nextPage"
          :disabled="currentPage === totalPages"
          class="px-4 py-2 bg-blue-100 hover:bg-blue-200 rounded disabled:opacity-50 transition"
        >
          Next
        </button>
      </div>

      <!-- Modal de edición -->
      <div v-if="showEditModal" class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
        <div class="bg-white p-6 rounded shadow-lg w-1/3">
          <h2 class="text-xl font-bold mb-4">Edit Sale</h2>

          <label class="block mb-2">
            Total:
            <input
              v-model.number="selectedVenta.total"
              type="number"
              class="border rounded w-full p-2 mt-1"
            />
          </label>

          <!-- Puedes agregar más campos editables aquí -->

          <div class="flex justify-end gap-2 mt-4">
            <button @click="closeModal" class="px-4 py-2 bg-gray-300 rounded">Cancel</button>
            <button @click="updateVenta" class="px-4 py-2 bg-blue-500 text-white rounded">Save</button>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { supabase } from "@/lib/supabaseClient";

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

const ventas = ref<Venta[]>([]);
const currentPage = ref(1);
const pageSize = 5;

const totalPages = computed(() => Math.ceil(ventas.value.length / pageSize));
const paginatedVentas = computed(() => {
  const start = (currentPage.value - 1) * pageSize;
  return ventas.value.slice(start, start + pageSize);
});

// Modal y edición
const selectedVenta = ref<Venta | null>(null);
const showEditModal = ref(false);

function editVenta(venta: Venta) {
  selectedVenta.value = { ...venta };
  showEditModal.value = true;
}

function closeModal() {
  showEditModal.value = false;
  selectedVenta.value = null;
}

async function updateVenta() {
  if (!selectedVenta.value) return;

  const { id, total } = selectedVenta.value;

  const { error } = await supabase
    .from("ventas")
    .update({ total }) // actualizar los campos que quieras
    .eq("id", id);

  if (!error) {
    const index = ventas.value.findIndex(v => v.id === id);
    if (index !== -1) ventas.value[index] = { ...selectedVenta.value };
    closeModal();
  } else {
    alert("Error updating sale: " + error.message);
  }
}

async function deleteVenta(id: string) {
  if (!confirm("⚠️ Are you sure you want to delete this sale? This cannot be undone.")) return;

  const { error } = await supabase.from("ventas").delete().eq("id", id);
  if (!error) {
    ventas.value = ventas.value.filter(v => v.id !== id);
    alert("Sale deleted successfully!");
  } else {
    alert("Error deleting sale: " + error.message);
  }
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function nextPage() {
  if (currentPage.value < totalPages.value) currentPage.value++;
}

function prevPage() {
  if (currentPage.value > 1) currentPage.value--;
}

onMounted(async () => {
  const { data, error } = await supabase
    .from("ventas")
    .select(`
      id,
      fecha_venta,
      total,
      clientes ( nombre ),
      empleados ( nombre ),
      detalle_venta (
        id,
        cantidad,
        subtotal,
        tipos_entrada ( nombre )
      )
    `)
    .order("fecha_venta", { ascending: false });

  if (error) {
    console.error("Error loading sales:", error.message);
    return;
  }

  ventas.value = data ?? [];
});
</script>
