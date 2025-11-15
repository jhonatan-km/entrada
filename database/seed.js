import 'dotenv/config';
import { faker } from '@faker-js/faker';
import { createClient } from '@supabase/supabase-js';

// Configuración inicial
faker.locale = 'es_MX';

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SERVICE_ROLE_KEY
);

const logError = (tabla, error) => {
  console.error(` Error en tabla '${tabla}':`, error.message || error);
  process.exit(1);
};

// =======================================================
//  CLIENTES
// =======================================================
const seedClientes = async (num) => {
  const clientes = Array.from({ length: num }).map(() => ({
    nombre: faker.person.fullName(),
    dni: faker.string.numeric({ length: 8 }),
    telefono: faker.phone.number('+51 9########'),
    fecha_registro: new Date(),
  }));

  const { data, error } = await supabase
    .from('clientes')
    .insert(clientes)
    .select('id');

  if (error) return logError('clientes', error);
  console.log(` Clientes insertados: ${data.length}`);
  return data;
};

// =======================================================
// 💼 EMPLEADOS
// =======================================================
const seedEmpleados = async (num) => {
  const empleados = Array.from({ length: num }).map(() => ({
    nombre: faker.person.fullName(),
    usuario: faker.internet.username(), //  corregido aquí
    rol: faker.helpers.arrayElement(['vendedor', 'admin']),
  }));

  const { data, error } = await supabase
    .from('empleados')
    .insert(empleados)
    .select('id');

  if (error) return logError('empleados', error);
  console.log(` Empleados insertados: ${data.length}`);
  return data;
};

// =======================================================
//  TIPOS DE ENTRADA
// =======================================================
const seedTiposEntrada = async () => {
  const tipos = [
    { nombre: 'Adulto', precio: 15.0, descripcion: 'Entrada general para adultos' },
    { nombre: 'Niño', precio: 8.0, descripcion: 'Entrada para menores de 12 años' },
    { nombre: 'Estudiante', precio: 10.0, descripcion: 'Entrada con descuento estudiantil' },
    { nombre: 'Tercera Edad', precio: 7.0, descripcion: 'Entrada con descuento para mayores de 60 años' },
  ];

  const { data, error } = await supabase
    .from('tipos_entrada')
    .insert(tipos)
    .select('id, precio');

  if (error) return logError('tipos_entrada', error);
  console.log(` Tipos de entrada insertados: ${data.length}`);
  return data;
};

// =======================================================
//  VENTAS
// =======================================================
const seedVentas = async (num, clientes, empleados) => {
  const ventas = Array.from({ length: num }).map(() => ({
    cliente_id: faker.helpers.arrayElement(clientes).id,
    empleado_id: faker.helpers.arrayElement(empleados).id,
    fecha_venta: faker.date.recent({ days: 30 }),
    total: 0, // Se actualizará luego
  }));

  const { data, error } = await supabase
    .from('ventas')
    .insert(ventas)
    .select('id');

  if (error) return logError('ventas', error);
  console.log(` Ventas insertadas: ${data.length}`);
  return data;
};

// =======================================================
//  DETALLE DE VENTAS
// =======================================================
const seedDetalleVenta = async (ventas, tiposEntrada) => {
  const detalles = [];

  for (const venta of ventas) {
    const numDetalles = faker.number.int({ min: 1, max: 3 });

    for (let i = 0; i < numDetalles; i++) {
      const tipo = faker.helpers.arrayElement(tiposEntrada);
      const cantidad = faker.number.int({ min: 1, max: 5 });
      const subtotal = tipo.precio * cantidad;

      detalles.push({
        venta_id: venta.id,
        tipo_entrada_id: tipo.id,
        cantidad,
        subtotal,
      });
    }
  }

  const { data, error } = await supabase
    .from('detalle_venta')
    .insert(detalles)
    .select('venta_id, subtotal');

  if (error) return logError('detalle_venta', error);
  console.log(` Detalles de venta insertados: ${data.length}`);
  return data;
};

// =======================================================
//  ACTUALIZAR TOTALES DE VENTA
// =======================================================
const actualizarTotales = async () => {
  const { data: detalles, error: detError } = await supabase
    .from('detalle_venta')
    .select('venta_id, subtotal');

  if (detError) return logError('detalle_venta', detError);

  const totales = detalles.reduce((acc, d) => {
    acc[d.venta_id] = (acc[d.venta_id] || 0) + parseFloat(d.subtotal);
    return acc;
  }, {});

  for (const [venta_id, total] of Object.entries(totales)) {
    const { error } = await supabase
      .from('ventas')
      .update({ total })
      .eq('id', venta_id);

    if (error) return logError('ventas', error);
  }

  console.log(' Totales actualizados correctamente.');
};

// =======================================================
//  EJECUCIÓN PRINCIPAL
// =======================================================
const runSeed = async () => {
  try {
    console.log(' Iniciando seed para todas las tablas...');

    const clientes = await seedClientes(30);
    const empleados = await seedEmpleados(8);
    const tiposEntrada = await seedTiposEntrada();
    const ventas = await seedVentas(40, clientes, empleados);
    await seedDetalleVenta(ventas, tiposEntrada);
    await actualizarTotales();

    console.log(' Seed completado con éxito.');
    process.exit(0);
  } catch (err) {
    console.error(' Error general en seed:', err);
    process.exit(1);
  }
};

runSeed();
