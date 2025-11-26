// JavaScript simplificado - Bootstrap maneja la mayor parte

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('SAMAY - Página cargada correctamente ✅');
    
    // Animación suave en cards al hacer click (excepto botones)
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', function(e) {
            // Solo animar si no se hizo click en el botón
            if (!e.target.closest('.btn-agregar')) {
                this.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            }
        });
    });
    
    // Efecto en los botones
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            // Animación de click
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
    });

    // Funcionalidad para categorías - Scroll a secciones
    document.querySelectorAll('.categoria-item').forEach(item => {
        item.addEventListener('click', function() {
            const categoria = this.querySelector('.categoria-text').textContent.trim().toLowerCase();
            
            console.log(`Categoría seleccionada: ${categoria}`);
            
            // Si es "Inicio", ir al principio de la página
            if (categoria === 'inicio') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }
            
            // Buscar la sección correspondiente
            const secciones = document.querySelectorAll('.section-title');
            secciones.forEach(seccion => {
                const textoSeccion = seccion.textContent.trim().toLowerCase();
                
                // Comparar el texto de la sección con la categoría
                if (textoSeccion === categoria) {
                    // Hacer scroll a la sección
                    const offsetTop = seccion.offsetTop - 80; // 80px de offset para el header
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    });

    // Sistema de calificación con estrellas
    document.querySelectorAll('.rating-star').forEach(star => {
        star.addEventListener('click', function() {
            const rating = this.getAttribute('data-rating');
            const stars = this.parentElement.querySelectorAll('.rating-star');
            
            stars.forEach((s, index) => {
                if (index < rating) {
                    s.classList.remove('bi-star');
                    s.classList.add('bi-star-fill', 'active');
                } else {
                    s.classList.remove('bi-star-fill', 'active');
                    s.classList.add('bi-star');
                }
            });
            
            console.log(`Calificación: ${rating} estrellas`);
        });
    });
});

// Cargar datos del producto en el modal
const productoModal = document.getElementById('productoModal');
if (productoModal) {
    productoModal.addEventListener('show.bs.modal', function (event) {
        const card = event.relatedTarget;
        
        // Obtener datos del producto
        const nombre = card.getAttribute('data-nombre');
        const precio = card.getAttribute('data-precio');
        const imagen = card.getAttribute('data-imagen');
        const ingredientes = card.getAttribute('data-ingredientes');
        const instrucciones = card.getAttribute('data-instrucciones');
        
        // Actualizar el modal
        document.getElementById('modalNombre').textContent = nombre;
        document.getElementById('modalPrecio').textContent = `Bs. ${precio}`;
        document.getElementById('modalImagen').src = imagen;
        
        // Actualizar ingredientes
        const listaIngredientes = document.getElementById('modalIngredientes');
        listaIngredientes.innerHTML = '';
        if (ingredientes) {
            ingredientes.split(',').forEach(ing => {
                const li = document.createElement('li');
                li.textContent = ing.trim();
                listaIngredientes.appendChild(li);
            });
        }
        
        // Actualizar instrucciones
        const listaInstrucciones = document.getElementById('modalInstrucciones');
        listaInstrucciones.innerHTML = '';
        if (instrucciones) {
            instrucciones.split('.').forEach((inst, index) => {
                if (inst.trim()) {
                    const li = document.createElement('li');
                    li.textContent = inst.trim();
                    listaInstrucciones.appendChild(li);
                }
            });
        }
        
        // Resetear estrellas
        document.querySelectorAll('.rating-star').forEach(star => {
            star.classList.remove('bi-star-fill', 'active');
            star.classList.add('bi-star');
        });
        
        // Guardar datos en el modal para el botón de agregar
        productoModal.productoActual = {
            nombre: nombre,
            precio: precio,
            imagen: imagen
        };
    });
}

// Función para agregar al carrito desde el modal
function agregarAlCarritoDesdeModal() {
    const modal = document.getElementById('productoModal');
    if (modal && modal.productoActual) {
        const producto = modal.productoActual;
        console.log(`Agregado al carrito: ${producto.nombre} - Bs. ${producto.precio}`);
        
        // Feedback visual
        const btn = event.target;
        const textoOriginal = btn.textContent;
        btn.textContent = '¡AGREGADO! ✓';
        btn.style.backgroundColor = '#5cb85c';
        
        setTimeout(() => {
            btn.textContent = textoOriginal;
            btn.style.backgroundColor = '';
        }, 2000);
    }
}

// Función para agregar al carrito desde la card directamente
function agregarAlCarrito(button) {
    const productCard = button.closest('.producto-card');
    const productName = productCard.querySelector('.producto-nombre').textContent;
    const productPrice = productCard.querySelector('.producto-precio').textContent;
    
    console.log(`Agregado al carrito: ${productName} - ${productPrice}`);
    
    // Feedback visual
    button.textContent = '¡AGREGADO! ✓';
    button.style.backgroundColor = '#5cb85c';
    
    setTimeout(() => {
        button.textContent = 'AGREGAR AL CARRITO';
        button.style.backgroundColor = '';
    }, 2000);
}