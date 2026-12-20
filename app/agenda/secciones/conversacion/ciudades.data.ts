/**
 * Ciudades principales de cada país, por su ISO. Las primeras cinco se
 * ofrecen a un toque, así que van por tamaño; el resto aparece al escribir.
 * Quien no encuentre la suya puede escribirla igual.
 */
export const CIUDADES: Record<string, string[]> = {
    AR: ['Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'La Plata', 'San Miguel de Tucumán', 'Mar del Plata', 'Salta', 'Santa Fe', 'San Juan', 'Resistencia', 'Neuquén', 'Corrientes', 'Posadas', 'Bahía Blanca', 'Paraná', 'San Salvador de Jujuy', 'San Luis', 'Bariloche', 'Ushuaia'],
    BO: ['Santa Cruz de la Sierra', 'La Paz', 'El Alto', 'Cochabamba', 'Sucre', 'Oruro', 'Tarija', 'Potosí', 'Trinidad', 'Montero', 'Cobija'],
    BR: ['São Paulo', 'Río de Janeiro', 'Brasilia', 'Salvador', 'Fortaleza', 'Belo Horizonte', 'Manaos', 'Curitiba', 'Recife', 'Goiânia', 'Porto Alegre', 'Belém', 'Campinas', 'Florianópolis', 'Natal', 'Vitória', 'Maceió', 'Campo Grande', 'Cuiabá', 'João Pessoa'],
    CL: ['Santiago', 'Valparaíso', 'Concepción', 'Viña del Mar', 'Antofagasta', 'La Serena', 'Temuco', 'Rancagua', 'Iquique', 'Puerto Montt', 'Talca', 'Arica', 'Chillán', 'Calama', 'Coquimbo', 'Osorno', 'Valdivia', 'Punta Arenas', 'Copiapó'],
    CO: ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena', 'Bucaramanga', 'Cúcuta', 'Pereira', 'Santa Marta', 'Ibagué', 'Manizales', 'Villavicencio', 'Armenia', 'Pasto', 'Neiva', 'Montería', 'Valledupar', 'Popayán', 'Tunja', 'Sincelejo'],
    CR: ['San José', 'Alajuela', 'Cartago', 'Heredia', 'Liberia', 'Puntarenas', 'Limón', 'Escazú', 'Santa Ana', 'San Isidro de El General', 'Jacó', 'Tamarindo'],
    CU: ['La Habana', 'Santiago de Cuba', 'Camagüey', 'Holguín', 'Santa Clara', 'Guantánamo', 'Bayamo', 'Las Tunas', 'Cienfuegos', 'Pinar del Río', 'Matanzas', 'Varadero', 'Trinidad'],
    DO: ['Santo Domingo', 'Santiago de los Caballeros', 'Punta Cana', 'La Romana', 'Puerto Plata', 'San Pedro de Macorís', 'San Cristóbal', 'La Vega', 'San Francisco de Macorís', 'Higüey', 'Moca', 'Bonao', 'Barahona', 'Sosúa'],
    EC: ['Quito', 'Guayaquil', 'Cuenca', 'Manta', 'Ambato', 'Santo Domingo', 'Machala', 'Portoviejo', 'Loja', 'Riobamba', 'Esmeraldas', 'Ibarra', 'Quevedo', 'Latacunga', 'Salinas', 'Durán', 'Samborondón'],
    GT: ['Ciudad de Guatemala', 'Mixco', 'Villa Nueva', 'Quetzaltenango', 'Antigua Guatemala', 'Escuintla', 'Cobán', 'Huehuetenango', 'Chimaltenango', 'Puerto Barrios', 'Mazatenango', 'Retalhuleu', 'Panajachel'],
    HN: ['Tegucigalpa', 'San Pedro Sula', 'La Ceiba', 'Choloma', 'El Progreso', 'Comayagua', 'Choluteca', 'Puerto Cortés', 'Danlí', 'Siguatepeque', 'Juticalpa', 'Roatán', 'Tela'],
    MX: ['Ciudad de México', 'Guadalajara', 'Monterrey', 'Puebla', 'Tijuana', 'León', 'Querétaro', 'Mérida', 'Cancún', 'Ciudad Juárez', 'Toluca', 'San Luis Potosí', 'Aguascalientes', 'Hermosillo', 'Chihuahua', 'Saltillo', 'Mexicali', 'Culiacán', 'Veracruz', 'Morelia', 'Oaxaca', 'Acapulco', 'Torreón', 'Cuernavaca', 'Playa del Carmen', 'Puerto Vallarta', 'Villahermosa', 'Tuxtla Gutiérrez', 'Xalapa', 'Mazatlán', 'La Paz', 'Durango', 'Tampico', 'Pachuca', 'Zacatecas'],
    NI: ['Managua', 'León', 'Masaya', 'Matagalpa', 'Granada', 'Chinandega', 'Estelí', 'Tipitapa', 'Jinotega', 'Bluefields', 'Rivas', 'San Juan del Sur'],
    PA: ['Ciudad de Panamá', 'San Miguelito', 'Colón', 'David', 'La Chorrera', 'Arraiján', 'Santiago', 'Chitré', 'Penonomé', 'Boquete', 'Las Tablas', 'Bocas del Toro'],
    PE: ['Lima', 'Arequipa', 'Trujillo', 'Cusco', 'Piura', 'Chiclayo', 'Callao', 'Huancayo', 'Iquitos', 'Tacna', 'Chimbote', 'Ica', 'Juliaca', 'Cajamarca', 'Pucallpa', 'Ayacucho', 'Puno', 'Huánuco', 'Huaraz', 'Tarapoto', 'Sullana', 'Chincha', 'Pisco', 'Paracas', 'Huacho', 'Tumbes', 'Máncora', 'Talara', 'Moquegua', 'Ilo', 'Puerto Maldonado', 'Abancay', 'Andahuaylas', 'Cerro de Pasco', 'Huancavelica', 'Moyobamba', 'Chachapoyas', 'Jaén', 'Barranca', 'Cañete', 'Urubamba', 'Tingo María'],
    PR: ['San Juan', 'Bayamón', 'Carolina', 'Ponce', 'Caguas', 'Guaynabo', 'Mayagüez', 'Arecibo', 'Dorado', 'Humacao', 'Fajardo', 'Rincón', 'Aguadilla'],
    PY: ['Asunción', 'Ciudad del Este', 'San Lorenzo', 'Luque', 'Encarnación', 'Capiatá', 'Lambaré', 'Fernando de la Mora', 'Caaguazú', 'Coronel Oviedo', 'Pedro Juan Caballero', 'Villarrica', 'Concepción'],
    SV: ['San Salvador', 'Santa Ana', 'San Miguel', 'Santa Tecla', 'Soyapango', 'Antiguo Cuscatlán', 'Sonsonate', 'Usulután', 'Ahuachapán', 'La Libertad', 'Zacatecoluca', 'Chalatenango'],
    UY: ['Montevideo', 'Punta del Este', 'Salto', 'Paysandú', 'Maldonado', 'Ciudad de la Costa', 'Rivera', 'Las Piedras', 'Tacuarembó', 'Melo', 'Mercedes', 'Colonia del Sacramento', 'Artigas', 'Minas', 'Durazno', 'Rocha'],
    VE: ['Caracas', 'Maracaibo', 'Valencia', 'Barquisimeto', 'Maracay', 'Ciudad Guayana', 'Barcelona', 'Maturín', 'San Cristóbal', 'Puerto La Cruz', 'Ciudad Bolívar', 'Mérida', 'Cumaná', 'Porlamar', 'Punto Fijo', 'Los Teques', 'Coro', 'Barinas'],
};

const CIUDADES_A_UN_TOQUE = 5;

export function ciudadesDe(iso: string): string[] {
    return CIUDADES[iso] ?? [];
}

export function ciudadesPrincipalesDe(iso: string): string[] {
    return ciudadesDe(iso).slice(0, CIUDADES_A_UN_TOQUE);
}
