// Milena Ovelar
// Programación Dispositivos Móviles - 2° Año
// Simulador de Carrito de Compras en TypeScript


interface Producto {
    id: number;
    nombre: string;
    precio: number;
    stock: number;
    categoria: string;
}

interface ItemCarrito {
    productId: number;
    nombre: string;
    precio: number;
    cantidad: number;
    subtotal: number;
}

const productosDisponibles: Producto[] = [
    { id: 1, nombre: "Notebook Lenovo", precio: 450000, stock: 5, categoria: "tecnologia" },
    { id: 2, nombre: "Mouse Inalámbrico", precio: 15000, stock: 20, categoria: "tecnologia" },
    { id: 3, nombre: "Zapatillas Nike", precio: 80000, stock: 10, categoria: "deportes" },
    { id: 4, nombre: "Remera Algodón", precio: 12000, stock: 0, categoria: "ropa" }
];

const carrito: ItemCarrito[] = [];

function agregarProducto(id: number, cantidad: number): void {
    if (cantidad <= 0) {
        console.log(`X Error: La cantidad a agregar debe ser mayor a 0 (Solicitado: ${cantidad}).`);
        return;
    }

    const productoCatalogo = productosDisponibles.find((p: Producto) => p.id === id);

    if (!productoCatalogo) {
        console.log(`X Error: El producto con ID ${id} no existe en el catálogo.`);
        return;
    }

    const itemExistente = carrito.find((item: ItemCarrito) => item.productId === id);
    const cantidadActualEnCarrito = itemExistente ? itemExistente.cantidad : 0;
    const cantidadTotalSolicitada = cantidadActualEnCarrito + cantidad;

  
    if (productoCatalogo.stock === 0) {
        console.log(`X Error: No hay stock disponible para "${productoCatalogo.nombre}".`);
        return;
    }

    if (cantidad > productoCatalogo.stock) {
    console.log(`X Error: Stock insuficiente para "${productoCatalogo.nombre}".`);
    return;
}
  
    if (itemExistente) {
        
        itemExistente.cantidad += cantidad;
        itemExistente.subtotal = itemExistente.cantidad * itemExistente.precio;
    } else {
        
        const nuevoItem: ItemCarrito = {
            productId: productoCatalogo.id,
            nombre: productoCatalogo.nombre,
            precio: productoCatalogo.precio,
            cantidad: cantidad,
            subtotal: productoCatalogo.precio * cantidad
        };
        carrito.push(nuevoItem);
    }

   
    productoCatalogo.stock -= cantidad;
    console.log(`✔ Agregado con éxito: ${cantidad}x "${productoCatalogo.nombre}" al carrito.`);
}


function mostrarDesgloseCarrito(): void {
    console.log("\n-------------------------------------------");
    console.log("             DETALLE DEL CARRITO           ");
    console.log("-------------------------------------------");

    if (carrito.length === 0) {
        console.log("El carrito de compras está vacío.");
        return;
    }

    
    carrito.forEach((item: ItemCarrito) => {
        console.log(`- ${item.nombre} x${item.cantidad} | Precio U.: $${item.precio} | Subtotal: $${item.subtotal}`);
    });

   
    let subtotalNeto: number = 0;
    carrito.forEach((item: ItemCarrito) => {
        subtotalNeto += item.subtotal;
    });


    let descuento: number = 0;
    if (subtotalNeto > 100000) {
        descuento = subtotalNeto * 0.10;
    }

   
    const baseImponible: number = subtotalNeto - descuento;
    const iva: number = baseImponible * 0.21;

    const totalFinal: number = baseImponible + iva;

    console.log("-------------------------------------------");
    console.log(`Subtotal Neto:     $${subtotalNeto}`);
    console.log(`Descuento (10%):  -$${descuento}`);
    console.log(`IVA (21%):         $${iva}`);
    console.log(`TOTAL FINAL:       $${totalFinal}`);
    console.log("-------------------------------------------\n");
}


console.log("=== INICIO DE SIMULACIÓN ===");


console.log("\n--- [Ejecutando Caso 1] ---");
agregarProducto(1, 1);
agregarProducto(2, 2); 
mostrarDesgloseCarrito();


console.log("--- [Ejecutando Caso 2] ---");
agregarProducto(1, 10); 


console.log("\n--- [Ejecutando Caso 3] ---");
agregarProducto(4, 1); 

console.log("\n--- [Ejecutando Caso 4] ---");
agregarProducto(999, 1);             

console.log("\n=== FIN DE SIMULACIÓN ===");