// Referencias a elementos del DOM
const servicioSeleccionado = document.getElementById("servicioSeleccionado");
const largoServicioGroup = document.getElementById("largoServicioGroup");
const largoSeleccionado = document.getElementById("largoSeleccionado");
const seccionRetiro = document.getElementById("seccionRetiro");
const checkRetiro = document.getElementById("checkRetiro");
const seccionDisenios = document.getElementById("seccionDisenios");
const seccionDecoraciones = document.getElementById("seccionDecoraciones");
const seccionSharosky = document.getElementById("seccionSharosky");
const checkSharosky = document.getElementById("checkSharosky");
const opcionesSharsorksy = document.getElementById("opcionesSharsorksy");
const sharPequenas = document.getElementById("sharPequenas");
const sharMedianas = document.getElementById("sharMedianas");
const sharGrandes = document.getElementById("sharGrandes");
const gridDisenios = document.getElementById("gridDisenios");
const gridDecoraciones = document.getElementById("gridDecoraciones");
const btnAgregar = document.getElementById("btnAgregar");
const listaItems = document.getElementById("listaItems");
const btnLimpiar = document.getElementById("btnLimpiar");

// Array para almacenar los items agregados
let itemsAgregados = [];

// Función para aplicar validación dinámica a inputs de diseños/decoraciones
function aplicarValidacionDinamica(input) {
    input.addEventListener('input', function() {
        let valor = this.value;
        
        // Remover caracteres no numéricos
        valor = valor.replace(/[^0-9]/g, '');
        
        // Convertir a número
        let numero = parseInt(valor);
        
        // Si está vacío o es inválido, dejarlo vacío temporalmente
        if (valor === '' || isNaN(numero)) {
            this.value = '';
            return;
        }
        
        // Validar límites (siempre 1-10)
        if (numero < 1) {
            this.value = 1;
        } else if (numero > 10) {
            this.value = 10;
        } else {
            this.value = numero;
        }
    });
    
    // Validar al perder el foco
    input.addEventListener('blur', function() {
        if (this.value === '' || parseInt(this.value) < 1) {
            this.value = 1;
        }
    });
    
    // Prevenir entrada de teclas no numéricas
    input.addEventListener('keydown', function(e) {
        // Permitir: backspace, delete, tab, escape, enter
        if ([8, 9, 27, 13, 46].indexOf(e.keyCode) !== -1 ||
            // Permitir: Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
            (e.keyCode === 65 && e.ctrlKey === true) ||
            (e.keyCode === 67 && e.ctrlKey === true) ||
            (e.keyCode === 86 && e.ctrlKey === true) ||
            (e.keyCode === 88 && e.ctrlKey === true) ||
            // Permitir: home, end, left, right
            (e.keyCode >= 35 && e.keyCode <= 39)) {
            return;
        }
        // Asegurar que es un número
        if ((e.shiftKey || (e.keyCode < 48 || e.keyCode > 57)) && (e.keyCode < 96 || e.keyCode > 105)) {
            e.preventDefault();
        }
    });
}

// Función para validar inputs de Sharosky (0 a 10000)
function validarInputSharosky(input) {
    input.addEventListener('input', function() {
        let valor = this.value;
        
        // Remover caracteres no numéricos
        valor = valor.replace(/[^0-9]/g, '');
        
        // Convertir a número
        let numero = parseInt(valor);
        
        // Si está vacío o es inválido, dejarlo en 0
        if (valor === '' || isNaN(numero)) {
            this.value = '0';
            return;
        }
        
        // Validar límites (0-10000)
        if (numero < 0) {
            this.value = 0;
        } else if (numero > 10000) {
            this.value = 10000;
        } else {
            this.value = numero;
        }
    });
    
    // Validar al perder el foco
    input.addEventListener('blur', function() {
        if (this.value === '' || parseInt(this.value) < 0) {
            this.value = 0;
        }
    });
    
    // Prevenir entrada de teclas no numéricas
    input.addEventListener('keydown', function(e) {
        // Permitir: backspace, delete, tab, escape, enter
        if ([8, 9, 27, 13, 46].indexOf(e.keyCode) !== -1 ||
            // Permitir: Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
            (e.keyCode === 65 && e.ctrlKey === true) ||
            (e.keyCode === 67 && e.ctrlKey === true) ||
            (e.keyCode === 86 && e.ctrlKey === true) ||
            (e.keyCode === 88 && e.ctrlKey === true) ||
            // Permitir: home, end, left, right
            (e.keyCode >= 35 && e.keyCode <= 39)) {
            return;
        }
        // Asegurar que es un número
        if ((e.shiftKey || (e.keyCode < 48 || e.keyCode > 57)) && (e.keyCode < 96 || e.keyCode > 105)) {
            e.preventDefault();
        }
    });
}

// Cargar servicios al inicio
function cargarServicios() {
    Servicios.forEach(servicio => {
        // Excluir "Retiro de Uñas" del select (ID 2)
        if (servicio.Serv_Id === 2) {
            return;
        }
        
        const option = document.createElement("option");
        option.value = JSON.stringify({
            id: servicio.Serv_Id,
            nombre: servicio.Serv_Nombre,
            precio: servicio.Serv_Precio
        });
        option.textContent = `${servicio.Serv_Nombre} - L. ${servicio.Serv_Precio.toFixed(2)}`;
        servicioSeleccionado.appendChild(option);
    });
}

// Cargar diseños como tarjetas con checkbox
function cargarDisenios() {
    gridDisenios.innerHTML = "";
    
    Disenios.forEach(disenio => {
        const card = document.createElement("div");
        card.className = "item-checkbox-card";
        card.innerHTML = `
            <div class="item-checkbox-header">
                <input type="checkbox" id="disenio-${disenio.Dise_Id}" data-id="${disenio.Dise_Id}" data-nombre="${disenio.Dise_Nombre}" data-precio="${disenio.Dise_Precio}">
                <div class="item-checkbox-info">
                    <div class="item-checkbox-nombre">${disenio.Dise_Nombre}</div>
                    <div class="item-checkbox-precio">L. ${disenio.Dise_Precio.toFixed(2)}</div>
                </div>
            </div>
            <div class="item-checkbox-cantidad">
                <label>Cantidad de uñas:</label>
                <input type="number" class="cantidad-input" min="1" max="10" value="1">
            </div>
        `;
        
        const checkbox = card.querySelector('input[type="checkbox"]');
        const cantidadInput = card.querySelector('.cantidad-input');
        
        // Aplicar validación al input de cantidad
        aplicarValidacionDinamica(cantidadInput);
        
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                card.classList.add('selected');
            } else {
                card.classList.remove('selected');
            }
            validarFormulario();
        });
        
        gridDisenios.appendChild(card);
    });
}

// Cargar decoraciones como tarjetas con checkbox
function cargarDecoraciones() {
    gridDecoraciones.innerHTML = "";
    
    Decoraciones.forEach(decoracion => {
        const card = document.createElement("div");
        card.className = "item-checkbox-card";
        card.innerHTML = `
            <div class="item-checkbox-header">
                <input type="checkbox" id="decoracion-${decoracion.Deco_Id}" data-id="${decoracion.Deco_Id}" data-nombre="${decoracion.Deco_Nombre}" data-precio="${decoracion.Deco_Precio}">
                <div class="item-checkbox-info">
                    <div class="item-checkbox-nombre">${decoracion.Deco_Nombre}</div>
                    <div class="item-checkbox-precio">L. ${decoracion.Deco_Precio.toFixed(2)}</div>
                </div>
            </div>
            <div class="item-checkbox-cantidad">
                <label>Cantidad de uñas:</label>
                <input type="number" class="cantidad-input" min="1" max="10" value="1">
            </div>
        `;
        
        const checkbox = card.querySelector('input[type="checkbox"]');
        const cantidadInput = card.querySelector('.cantidad-input');
        
        // Aplicar validación al input de cantidad
        aplicarValidacionDinamica(cantidadInput);
        
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                card.classList.add('selected');
            } else {
                card.classList.remove('selected');
            }
            validarFormulario();
        });
        
        gridDecoraciones.appendChild(card);
    });
}

// Manejar cambio de servicio
function manejarCambioServicio() {
    const servicioValue = servicioSeleccionado.value;
    
    if (servicioValue === "") {
        largoServicioGroup.style.display = "none";
        seccionRetiro.style.display = "none";
        seccionDisenios.style.display = "none";
        seccionDecoraciones.style.display = "none";
        seccionSharosky.style.display = "none";
        btnAgregar.disabled = true;
        return;
    }
    
    const servicio = JSON.parse(servicioValue);
    
    // Limpiar select de largo
    largoSeleccionado.innerHTML = '<option value="">-- Seleccione un largo --</option>';
    
    // Si es Acrilicas, mostrar largos de LargoAc
    if (servicio.id === 3) {
        largoServicioGroup.style.display = "block";
        LargoAc.forEach(largo => {
            const option = document.createElement("option");
            option.value = JSON.stringify({
                id: largo.LarA_Id,
                nombre: largo.LarA_Nombre,
                precio: largo.LarA_Precio
            });
            option.textContent = `${largo.LarA_Nombre} - L. ${largo.LarA_Precio.toFixed(2)}`;
            largoSeleccionado.appendChild(option);
        });
    } 
    // Si es Semipermanente, mostrar largos de LargoSe
    else if (servicio.id === 4) {
        largoServicioGroup.style.display = "block";
        LargoSe.forEach(largo => {
            const option = document.createElement("option");
            option.value = JSON.stringify({
                id: largo.LaSe_Id,
                nombre: largo.LaSe_Nombre,
                precio: largo.LaSe_Precio
            });
            option.textContent = `${largo.LaSe_Nombre} - L. ${largo.LaSe_Precio.toFixed(2)}`;
            largoSeleccionado.appendChild(option);
        });
    } 
    // Si es otro servicio, ocultar select de largo
    else {
        largoServicioGroup.style.display = "none";
    }
    
    // Si NO es "Retiro de Uñas", mostrar diseños, decoraciones y Sharosky
    if (servicio.id !== 2) {
        seccionRetiro.style.display = "block";
        seccionDisenios.style.display = "block";
        seccionDecoraciones.style.display = "block";
        seccionSharosky.style.display = "block";
    } else {
        seccionRetiro.style.display = "none";
        seccionDisenios.style.display = "none";
        seccionDecoraciones.style.display = "none";
        seccionSharosky.style.display = "none";
        // Desmarcar todos los checkboxes
        document.querySelectorAll('.item-checkbox-card input[type="checkbox"]').forEach(cb => {
            cb.checked = false;
            cb.closest('.item-checkbox-card').classList.remove('selected');
        });
        // Resetear Sharosky
        checkSharosky.checked = false;
        opcionesSharsorksy.style.display = "none";
        sharPequenas.value = 0;
        sharMedianas.value = 0;
        sharGrandes.value = 0;
    }
    
    validarFormulario();
}

// Validar si se puede agregar
function validarFormulario() {
    const servicioValue = servicioSeleccionado.value;
    
    if (servicioValue === "") {
        btnAgregar.disabled = true;
        return;
    }
    
    const servicio = JSON.parse(servicioValue);
    
    // Si es Acrilicas o Semipermanente, validar que se haya seleccionado un largo
    if (servicio.id === 3 || servicio.id === 4) {
        if (largoSeleccionado.value === "") {
            btnAgregar.disabled = true;
            return;
        }
    }
    
    btnAgregar.disabled = false;
}

// Función para agregar items a la cotización
function agregarItem() {
    const servicioValue = servicioSeleccionado.value;
    if (!servicioValue) return;
    
    const servicio = JSON.parse(servicioValue);
    
    // Verificar si es Acrilicas o Semipermanente
    if (servicio.id === 3 || servicio.id === 4) {
        // Para Acrilicas y Semipermanente, SOLO agregar si hay largo seleccionado
        if (largoSeleccionado.value) {
            const largo = JSON.parse(largoSeleccionado.value);
            
            // SOLO agregar el servicio CON el largo (no agregar el servicio base)
            itemsAgregados.push({
                tipo: "servicio",
                id: servicio.id,
                nombre: `${servicio.nombre} - ${largo.nombre}`,
                precio: largo.precio,
                cantidad: 1,
                subtotal: largo.precio
            });
            
            // Agregar diseños y decoraciones seleccionados
            // Agregar diseños seleccionados
            document.querySelectorAll('#gridDisenios .item-checkbox-card input[type="checkbox"]:checked').forEach(checkbox => {
                const card = checkbox.closest('.item-checkbox-card');
                const cantidadInput = card.querySelector('.cantidad-input');
                const cantidad = parseInt(cantidadInput.value) || 1;
                const precio = parseFloat(checkbox.dataset.precio);
                
                itemsAgregados.push({
                    tipo: "disenio",
                    id: parseInt(checkbox.dataset.id),
                    nombre: checkbox.dataset.nombre,
                    precio: precio,
                    cantidad: cantidad,
                    subtotal: precio * cantidad
                });
            });
            
            // Agregar decoraciones seleccionadas
            document.querySelectorAll('#gridDecoraciones .item-checkbox-card input[type="checkbox"]:checked').forEach(checkbox => {
                const card = checkbox.closest('.item-checkbox-card');
                const cantidadInput = card.querySelector('.cantidad-input');
                const cantidad = parseInt(cantidadInput.value) || 1;
                const precio = parseFloat(checkbox.dataset.precio);
                
                itemsAgregados.push({
                    tipo: "decoracion",
                    id: parseInt(checkbox.dataset.id),
                    nombre: checkbox.dataset.nombre,
                    precio: precio,
                    cantidad: cantidad,
                    subtotal: precio * cantidad
                });
            });
        }
    } else {
        // Para otros servicios, agregar el servicio normalmente
        itemsAgregados.push({
            tipo: "servicio",
            id: servicio.id,
            nombre: servicio.nombre,
            precio: servicio.precio,
            cantidad: 1,
            subtotal: servicio.precio
        });
        
        // Si NO es retiro, agregar diseños y decoraciones seleccionados
        if (servicio.nombre !== "Retiro de Uñas") {
            // Agregar diseños seleccionados
            document.querySelectorAll('#gridDisenios .item-checkbox-card input[type="checkbox"]:checked').forEach(checkbox => {
                const card = checkbox.closest('.item-checkbox-card');
                const cantidadInput = card.querySelector('.cantidad-input');
                const cantidad = parseInt(cantidadInput.value) || 1;
                const precio = parseFloat(checkbox.dataset.precio);
                
                itemsAgregados.push({
                    tipo: "disenio",
                    id: parseInt(checkbox.dataset.id),
                    nombre: checkbox.dataset.nombre,
                    precio: precio,
                    cantidad: cantidad,
                    subtotal: precio * cantidad
                });
            });
            
            // Agregar decoraciones seleccionadas
            document.querySelectorAll('#gridDecoraciones .item-checkbox-card input[type="checkbox"]:checked').forEach(checkbox => {
                const card = checkbox.closest('.item-checkbox-card');
                const cantidadInput = card.querySelector('.cantidad-input');
                const cantidad = parseInt(cantidadInput.value) || 1;
                const precio = parseFloat(checkbox.dataset.precio);
                
                itemsAgregados.push({
                    tipo: "decoracion",
                    id: parseInt(checkbox.dataset.id),
                    nombre: checkbox.dataset.nombre,
                    precio: precio,
                    cantidad: cantidad,
                    subtotal: precio * cantidad
                });
            });
        }
    }
    // AGREGAR RETIRO DE UÑAS SI ESTÁ MARCADO
    if (checkRetiro.checked) {
        const servicioRetiro = Servicios.find(s => s.Serv_Id === 2);
        itemsAgregados.push({
            tipo: "retiro",
            id: 2,
            nombre: servicioRetiro.Serv_Nombre,
            precio: servicioRetiro.Serv_Precio,
            cantidad: 1,
            subtotal: servicioRetiro.Serv_Precio
        });
    }
    // AGREGAR SHAROSKY SI ESTÁ MARCADO Y HAY CANTIDADES
    if (checkSharosky.checked) {
        const cantPequenas = parseInt(sharPequenas.value) || 0;
        const cantMedianas = parseInt(sharMedianas.value) || 0;
        const cantGrandes = parseInt(sharGrandes.value) || 0;
        
        if (cantPequenas > 0) {
            const precioUnit = Sharosky[0].Shar_Precio;
            itemsAgregados.push({
                tipo: "sharosky",
                id: Sharosky[0].Shar_Id,
                nombre: Sharosky[0].Shar_Nombre,
                precio: precioUnit,
                cantidad: cantPequenas,
                subtotal: precioUnit * cantPequenas
            });
        }
        
        if (cantMedianas > 0) {
            const precioUnit = Sharosky[1].Shar_Precio;
            itemsAgregados.push({
                tipo: "sharosky",
                id: Sharosky[1].Shar_Id,
                nombre: Sharosky[1].Shar_Nombre,
                precio: precioUnit,
                cantidad: cantMedianas,
                subtotal: precioUnit * cantMedianas
            });
        }
        
        if (cantGrandes > 0) {
            const precioUnit = Sharosky[2].Shar_Precio;
            itemsAgregados.push({
                tipo: "sharosky",
                id: Sharosky[2].Shar_Id,
                nombre: Sharosky[2].Shar_Nombre,
                precio: precioUnit,
                cantidad: cantGrandes,
                subtotal: precioUnit * cantGrandes
            });
        }
    }
    
    // Resetear formulario
    servicioSeleccionado.value = "";
    largoServicioGroup.style.display = "none";
    seccionRetiro.style.display = "none";
    seccionDisenios.style.display = "none";
    seccionDecoraciones.style.display = "none";
    seccionSharosky.style.display = "none";
    
    // Desmarcar todos los checkboxes
    document.querySelectorAll('.item-checkbox-card input[type="checkbox"]').forEach(cb => {
        cb.checked = false;
        cb.closest('.item-checkbox-card').classList.remove('selected');
    });
    
    // Resetear cantidades
    document.querySelectorAll('.cantidad-input').forEach(input => {
        input.value = 1;
    });

    // Resetear checkbox de Retiro
    checkRetiro.checked = false;

    // Resetear Sharosky
    checkSharosky.checked = false;
    opcionesSharsorksy.style.display = "none";
    sharPequenas.value = 0;
    sharMedianas.value = 0;
    sharGrandes.value = 0;

    btnAgregar.disabled = true;
    
    // Actualizar vista
    mostrarItems();
    actualizarResumen();
}

// Función para mostrar los items agregados
function mostrarItems() {
    if (itemsAgregados.length === 0) {
        listaItems.innerHTML = '<p class="empty-message">No hay items agregados aún</p>';
        return;
    }

    listaItems.innerHTML = "";

    itemsAgregados.forEach((item, index) => {
        const itemCard = document.createElement("div");
        itemCard.className = "item-card";

        const tipoTexto = item.tipo === "servicio" ? "Servicio" :
                        item.tipo === "retiro" ? "Retiro" :
                        item.tipo === "disenio" ? "Diseño" : 
                        item.tipo === "sharosky" ? "Sharosky" : "Decoración";

        // Para servicios y retiro, mostrar solo el nombre y precio
        if (item.tipo === "servicio" || item.tipo === "retiro") {
            itemCard.innerHTML = `
                <div class="item-info">
                    <span class="item-tipo">${tipoTexto}</span>
                    <div class="item-nombre">${item.nombre}</div>
                </div>
                <div class="item-subtotal">L. ${item.subtotal.toFixed(2)}</div>
                <button class="btn-eliminar" onclick="eliminarItem(${index})">✕</button>
            `;
        } else if(item.tipo === "sharosky") {
            // Para Sharosky, mostrar cantidad de piedras
            itemCard.innerHTML = `
                <div class="item-info">
                    <span class="item-tipo">${tipoTexto}</span>
                    <div class="item-nombre">${item.nombre}</div>
                    <div class="item-detalles">
                        ${item.cantidad} piedra${item.cantidad > 1 ? 's' : ''} × L. ${item.precio.toFixed(2)} c/u
                    </div>
                </div>
                <div class="item-subtotal">L. ${item.subtotal.toFixed(2)}</div>
                <button class="btn-eliminar" onclick="eliminarItem(${index})">✕</button>
            `;
        } else {
            // Para diseños y decoraciones, mostrar cantidad de uñas
            itemCard.innerHTML = `
                <div class="item-info">
                    <span class="item-tipo">${tipoTexto}</span>
                    <div class="item-nombre">${item.nombre}</div>
                    <div class="item-detalles">
                        ${item.cantidad} uña${item.cantidad > 1 ? 's' : ''} × L. ${item.precio.toFixed(2)} c/u
                    </div>
                </div>
                <div class="item-subtotal">L. ${item.subtotal.toFixed(2)}</div>
                <button class="btn-eliminar" onclick="eliminarItem(${index})">✕</button>
            `;
        }

        listaItems.appendChild(itemCard);
    });
}

// Función para eliminar un item
function eliminarItem(index) {
    itemsAgregados.splice(index, 1);
    mostrarItems();
    actualizarResumen();
}

// Función para actualizar el resumen de cotización
function actualizarResumen() {
    let totalServicios = 0;
    let totalDisenios = 0;
    let totalDecoraciones = 0;
    let totalSharosky = 0;

    itemsAgregados.forEach(item => {
        if (item.tipo === "servicio" || item.tipo === "retiro") {
            totalServicios += item.subtotal;
        } else if (item.tipo === "disenio") {
            totalDisenios += item.subtotal;
        } else if (item.tipo === "decoracion") {
            totalDecoraciones += item.subtotal;
        } else if (item.tipo === "sharosky") {
            totalSharosky += item.subtotal;
        }
    });

    const totalGeneral = totalServicios + totalDisenios + totalDecoraciones + totalSharosky;

    // Actualizar valores en el resumen
    document.querySelector("#resumenServicios .resumen-valor").textContent = `L. ${totalServicios.toFixed(2)}`;
    document.querySelector("#resumenSharosky .resumen-valor").textContent = `L. ${totalSharosky.toFixed(2)}`;
    document.querySelector("#resumenDisenios .resumen-valor").textContent = `L. ${totalDecoraciones.toFixed(2)}`;
    document.querySelector("#resumenTonosExtra .resumen-valor").textContent = `L. ${totalDisenios.toFixed(2)}`;
    
    document.getElementById("totalGeneral").textContent = `L. ${totalGeneral.toFixed(2)}`;
}

// Función para limpiar toda la cotización
function limpiarCotizacion() {
    if (itemsAgregados.length === 0) {
        return;
    }

    if (confirm("¿Estás seguro de que deseas limpiar toda la cotización?")) {
        itemsAgregados = [];
        mostrarItems();
        actualizarResumen();
    }
}

// Event Listeners
servicioSeleccionado.addEventListener("change", manejarCambioServicio);
largoSeleccionado.addEventListener("change", validarFormulario);
btnAgregar.addEventListener("click", agregarItem);
btnLimpiar.addEventListener("click", limpiarCotizacion);
checkSharosky.addEventListener("change", function() {
    if (this.checked) {
        opcionesSharsorksy.style.display = "block";
    } else {
        opcionesSharsorksy.style.display = "none";
        // Resetear valores
        sharPequenas.value = 0;
        sharMedianas.value = 0;
        sharGrandes.value = 0;
    }
});

// Inicialización
cargarServicios();
cargarDisenios();
cargarDecoraciones();
validarInputSharosky(sharPequenas);
validarInputSharosky(sharMedianas);
validarInputSharosky(sharGrandes);
mostrarItems();
actualizarResumen();