const router = () => {
const app = document.getElementById('app');
const path = window.location.hash;
    
    switch (path) {
        case '#/gallery':
            app.innerHTML = '<mi-galeria-imagenes></mi-galeria-imagenes>';
            break;
        case '#/direction':
            app.innerHTML = '<mi-direction></mi-direction>';
            break;
        case '#/About':
            app.innerHTML = '<mi-about></mi-about>';
            break;
        case '#/Questions':
            app.innerHTML = '<mi-questions></mi-questions>';
            break;
            
        default:
            app.innerHTML = '<mi-home></mi-home>';
            break;
    }
};

window.addEventListener('hashchange', router);// Llama a la función router cada vez que cambia el hash en la URL
window.addEventListener('load', router);// Llama a la función router cuando la página se carga por primera vez


/*const router =()=>{
funcion de flecha
}*/