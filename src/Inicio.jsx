import "./estilo.css"

function Inicio()
{
    return(
        <div className="contenido">
                    
            <div className="text-center my-4">
                <h1 className="text-danger">🎄 ¡Feliz Navidad 2025! 🎅</h1>
                <p className="fs-5">Bienvenido a mi proyecto navideño creado con React</p>
            </div>

            <div className="card mb-4">
                <div className="card-body">
                <h5 className="card-title text">Sobre este Proyecto</h5>
                <p className="card-text">
                    Hola, soy <strong> Alejandra </strong>, estudiante de primer año de Informática.
                    Este es mi proyecto final para la clase de Programación Web II.
                </p>
                <p>He creado este sitio navideño usando:</p>
                <ul>
                    <li className="lista">React (para los componentes)</li>
                    <li className="lista">React Router (para la navegación)</li>
                    <li className="lista">Bootstrap 5.2 (para el diseño)</li>
                </ul>
                </div>
            </div>

            <h3 className="text-center mb-3">Explora mi Sitio Navideño</h3>
            
            <div className="row">
                
                <div className="col-md-3 mb-3">
                <div className="card h-100">
                    <div className="card-body text-center">
                    <h5 className="card-title">Árbol</h5>
                    <p className="card-text">Página sobre el árbol de Navidad</p>
                    <a href="/ArbolNavideño" className="btn btn-success btn-sm">Ver Árbol</a>
                    </div>
                </div>
                </div>
                
                <div className="col-md-3 mb-3">
                <div className="card h-100">
                    <div className="card-body text-center">
                    <h5 className="card-title">Villancicos</h5>
                    <p className="card-text">Página sobre villancicos navideños</p>
                    <a href="/Villancicos" className="btn btn-primary btn-sm">Ver Villancicos</a>
                    </div>
                </div>
                </div>
            
                <div className="col-md-3 mb-3">
                <div className="card h-100">
                    <div className="card-body text-center">
                    <h5 className="card-title">Regalos</h5>
                    <p className="card-text">Página sobre regalos navideños</p>
                    <a href="/Regalos" className="btn btn-warning btn-sm">Ver Regalos</a>
                    </div>
                </div>
                </div>
                
                <div className="col-md-3 mb-3">
                <div className="card h-100">
                    <div className="card-body text-center">
                    <h5 className="card-title">Recetas</h5>
                    <p className="card-text">Página sobre recetas navideñas</p>
                    <a href="/Recetas" className="btn btn-danger btn-sm">Ver Recetas</a>
                    </div>
                </div>
                </div>
                
            </div>
        </div>
    );
}
export default Inicio;