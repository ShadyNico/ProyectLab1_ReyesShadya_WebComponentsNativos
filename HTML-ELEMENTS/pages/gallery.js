class MiGaleriaImagenes extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' }); //*permite que el componente se vea en el documento*//
    }
    connectedCallback() { //*se ejecuta cuando el componente se conecta al DOM*//
        const elementos = [ //*array de objetos que contiene la información de cada imagen*//
            {
                src:"https://w.wallhaven.cc/full/9o/wallhaven-9oo8k1.jpg",
                titulo:"Primera Imagen Wallhaven",
                descripcion:"Sacado de Wallhaven.cc"
            },
            {
                src:"https://w.wallhaven.cc/full/ml/wallhaven-mlzoy1.png",
                titulo:"Segunda Imagen Wallhaven",
                descripcion:"Sacado de Wallhaven.cc"
            },
            {
                src:"https://w.wallhaven.cc/full/k8/wallhaven-k881zd.jpg",
                titulo:"Tercera Imagen Wallhaven",
                descripcion:"Sacado de Wallhaven.cc"
            },
            {
                src:"https://w.wallhaven.cc/full/k8/wallhaven-k81776.jpg",
                titulo:"Cuarta Imagen Wallhaven",
                descripcion:"Sacado de Wallhaven.cc"
            },
            {
                src:"https://w.wallhaven.cc/full/qr/wallhaven-qr27rq.jpg",
                titulo:"Quinta Imagen Wallhaven",
                descripcion:"Sacado de Wallhaven.cc"
            },
            {
                src:"https://w.wallhaven.cc/full/3q/wallhaven-3qqdg6.jpg",
                titulo:"Sexta Imagen Wallhaven",
                descripcion:"Sacado de Wallhaven.cc"
            },
            {
                src:"https://w.wallhaven.cc/full/gw/wallhaven-gwwkql.jpg",
                titulo:"Septima Imagen Wallhaven",
                descripcion:"Sacado de Wallhaven.cc"
            },
            {
                src:"https://w.wallhaven.cc/full/w5/wallhaven-w5eq57.jpg",
                titulo:"Octava Imagen Wallhaven",
                descripcion:"Sacado de Wallhaven.cc"
            },
            {
                src:"https://w.wallhaven.cc/full/yq/wallhaven-yqqvv7.jpg",
                titulo:"Novena Imagen Wallhaven",
                descripcion:"Sacado de Wallhaven.cc"
            },
            {
                src:"https://w.wallhaven.cc/full/21/wallhaven-219zgx.jpg",
                titulo:"Decima Imagen Wallhaven",
                descripcion:"Sacado de Wallhaven.cc"
            },
            {
                src:"https://w.wallhaven.cc/full/l8/wallhaven-l8wlpl.jpg",
                titulo:"Imagen Once Wallhaven",
                descripcion:"Sacado de Wallhaven.cc"
            },
            {
                src:"https://w.wallhaven.cc/full/3l/wallhaven-3lwmjv.jpg",
                titulo:"Imagen Doce Wallhaven",
                descripcion:"Sacado de Wallhaven.cc"
            },
        ]
        this.shadowRoot.innerHTML = ` 
            <style>
                .host{
                    display: block;
                    padding: 20px;
                } 

                .galeria{
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
                    gap: 20px; 
                }

            </style>

           <div class="galeria">
                ${elementos.map((elemento) => `
                    <mi-card 
                        src="${elemento.src}"
                        titulo="${elemento.titulo}"
                        descripcion="${elemento.descripcion}"
                    ></mi-card>
                `).join('')}
           </div>
        `;
    }

    disconnectcallback() { //*se ejecuta cuando el componente se desconecta del DOM*//
        console.log('Componente desconectado');
        //se usa en casos específicos, como para limpiar recursos o cancelar suscripciones cuando el componente ya no es necesario
    }

    attributeChangedCallback() { //*se ejecuta cuando un atributo del componente cambia*//
        console.log('Elemento editado');
        //se usa en casos especificos
    }
}
customElements.define('mi-galeria-imagenes', MiGaleriaImagenes);

//El shadow DOM tiene mayor seguridad porque el contenido del 
// componente no puede ser accedido ni modificado desde el exterior, 
// lo que evita conflictos de estilos y asegura que el componente 
// funcione de manera independiente.

//diferencia entre pagina sistema y aplicacion
//pagina: es un documento HTML que se muestra en el navegador, puede contener texto, imágenes, videos, etc. y se accede a través de una URL.
//sistema: es un conjunto de componentes y funcionalidades que trabajan juntos para realizar una tarea específica, como un sistema operativo o un sistema de gestión de bases de datos.
//aplicacion: es un programa o software diseñado para realizar una función específica, como una aplicación de mensajería, una aplicación de edición de fotos, etc. Las aplicaciones pueden ser parte de un sistema más grande o pueden funcionar de manera independiente.

