function Recetas()
{
    return(
        <div className="contendedor">
            
            <div className="text-center my-4">
                <h1 className="text-danger">🍪 Recetas Navideñas 🎂</h1>
                <p className="fs-5">Deliciosas recetas para disfrutar en familia esta Navidad</p>
            </div>

                
            <div className="row mb-4">
                <div className="col-md-8 mx-auto">
                <div className="card border-danger">
                    <div className="card-body text-center">
                    <h5 className="card-title text-danger">La Magia de la Cocina Navideña</h5>
                    <p className="card-text">
                        La comida une a las familias durante la Navidad. Estas recetas tradicionales 
                        han pasado de generación en generación, llenando los hogares de aromas 
                        y sabores especiales.
                    </p>
                    </div>
                </div>
                </div>
            </div>

            <h3 className="text-center mb-4">Recetas Tradicionales</h3>
            
            <div className="row mb-4">
                
              
                <div className="col-md-4 mb-3">
                <div className="card h-100 border-warning">
                    <div className="card-body">
                    <div className="text-center">
                        <div className="fs-1 mb-2">🍪</div>
                        <h5 className="card-title text-warning">Galletas de Jengibre</h5>
                    </div>
                    <h6>Ingredientes:</h6>
                    <ul className="small">
                        <li>2 tazas de harina</li>
                        <li>1 cda. de jengibre en polvo</li>
                        <li>1/2 taza de mantequilla</li>
                        <li>1/2 taza de azúcar moreno</li>
                        <li>1 huevo</li>
                    </ul>
                    <h6>Preparación:</h6>
                    <p className="small">
                        1. Mezclar ingredientes secos.<br/>
                        2. Batir mantequilla con azúcar.<br/>
                        3. Unir todo y hornear 10 min.
                    </p>
                    <div className="text-center mt-3">
                        <span className="badge bg-warning">⏰ 30 min</span>
                        <span className="badge bg-danger ms-2">🍽️ 20 porciones</span>
                    </div>
                    </div>
                </div>
                </div>
                
                <div className="col-md-4 mb-3">
                <div className="card h-100 border-success">
                    <div className="card-body">
                    <div className="text-center">
                        <div className="fs-1 mb-2">🦃</div>
                        <h5 className="card-title text-success">Pavo Navideño</h5>
                    </div>
                    <h6>Ingredientes:</h6>
                    <ul className="small">
                        <li>1 pavo de 5 kg</li>
                        <li>Sal, pimienta, romero</li>
                        <li>2 cebollas</li>
                        <li>4 zanahorias</li>
                        <li>1 taza de vino blanco</li>
                    </ul>
                    <h6>Preparación:</h6>
                    <p className="small">
                        1. Sazonar el pavo.<br/>
                        2. Rellenar con vegetales.<br/>
                        3. Hornear 4 horas a 180°C.
                    </p>
                    <div className="text-center mt-3">
                        <span className="badge bg-success">⏰ 4 horas</span>
                        <span className="badge bg-primary ms-2">🍽️ 8 personas</span>
                    </div>
                    </div>
                </div>
                </div>
              
                <div className="col-md-4 mb-3">
                <div className="card h-100 border-primary">
                    <div className="card-body">
                    <div className="text-center">
                        <div className="fs-1 mb-2">🍷</div>
                        <h5 className="card-title text-primary">Ponche Navideño</h5>
                    </div>
                    <h6>Ingredientes:</h6>
                    <ul className="small">
                        <li>2 litros de jugo de manzana</li>
                        <li>1 taza de jugo de naranja</li>
                        <li>1 rama de canela</li>
                        <li>5 clavos de olor</li>
                        <li>Fruta picada al gusto</li>
                    </ul>
                    <h6>Preparación:</h6>
                    <p className="small">
                        1. Calentar todos los jugos.<br/>
                        2. Añadir especias y fruta.<br/>
                        3. Servir caliente.
                    </p>
                    <div className="text-center mt-3">
                        <span className="badge bg-primary">⏰ 20 min</span>
                        <span className="badge bg-info ms-2">🍽️ 10 vasos</span>
                    </div>
                    </div>
                </div>
                </div>
                
            </div>

            <div className="row mb-4">
                <div className="col-md-6">
                <div className="card bg-danger text-dark">
                    <div className="card-body">
                    <h5 className="card-title">🎂 Postres Navideños</h5>
                    <div className="row mt-3">
                        <div className="col-6">
                        <ul>
                            <li>Buñuelos</li>
                            <li>Natilla</li>
                            <li>Hojaldras</li>
                            <li>Turrón</li>
                        </ul>
                        </div>
                        <div className="col-6">
                        <ul>
                            <li>Panettone</li>
                            <li>Pandoro</li>
                            <li>Mazapán</li>
                            <li>Polvorones</li>
                        </ul>
                        </div>
                    </div>
                    </div>
                </div>
                </div>
                
                <div className="col-md-6">
                <div className="card bg-danger text-dark">
                    <div className="card-body">
                    <h5 className="card-title">Consejos para Cocinar</h5>
                    <ol className="mt-3 small">
                        <li>Prepara los ingredientes con anticipación</li>
                        <li>Involucra a toda la familia en la cocina</li>
                        <li>Decora los platos con toques navideños</li>
                        <li>Sirve con amor y alegría</li>
                        <li>¡Disfruta el proceso tanto como el resultado!</li>
                    </ol>
                    </div>
                </div>
                </div>
            </div>

            {/* ENLACES A RECETAS EN LÍNEA */}
            <div className="card mb-4">
                <div className="card-body">
                <h5 className="card-title text-center text-success">📱 Más Recetas en Línea</h5>
                <p className="text-center mb-3">Encuentra más recetas navideñas en estos sitios (se abren en nueva pestaña):</p>
                
                <div className="d-flex flex-wrap justify-content-center gap-2">
                    <a 
                    href="https://www.recetasgratis.net"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-success"
                    >
                    📖 RecetasGratis
                    </a>
                    
                    <a 
                    href="https://www.youtube.com/c/RecetasNavidenas"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-danger"
                    >
                    🎥 YouTube Recetas
                    </a>
                    
                    <a 
                    href="https://cookpad.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-warning"
                    >
                    👩‍🍳 Cookpad
                    </a>
                    
                    <a 
                    href="https://www.allrecipes.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-primary"
                    >
                    🌍 AllRecipes
                    </a>
                </div>
                </div>
            </div>

          
            <div className="row mb-4">
                <div className="col-12">
                <div className="bg-light p-4 rounded">
                    <h5 className="text">Receta Express: Hot Chocolate</h5>
                    <div className="row mt-3 align-items-center">
                    <div className="col-md-4 text-center">
                        <div className="fs-1">
                           <img className="imag" src="./public/chocolate.jpg" alt="" />
                        </div>
                    </div>
                    <div className="col-md-8">
                        <p><strong>Ingredientes:</strong> 2 tazas de leche, 2 cdas. de cacao, 2 cdas. de azúcar, 1/4 cdta. de canela.</p>
                        <p><strong>Preparación:</strong> Calienta la leche, disuelve el cacao y azúcar, añade canela. ¡Listo en 5 minutos!</p>
                        <div className="text-center">
                        <span className="badge bg-danger">Fácil</span>
                        <span className="badge bg-success ms-2">Rápido</span>
                        <span className="badge bg-primary ms-2">Delicioso</span>
                        </div>
                    </div>
                    </div>
                </div>
                </div>
            </div>

          
            <div className="card mb-4 border-danger">
                <div className="card-body">
                <h5 className="card-title text-center text-danger">Mi Receta Navideña Favorita</h5>
                <div className="text-center">
                    <div className="fs-1 mb-2">🎄</div>
                    <h6>Galletas de Navidad de mi Abuela</h6>
                    <p className="small">
                    Esta receta la aprendí de mi abuela. Cada año preparamos estas galletas 
                    juntas y decoramos con glacé de colores. Es una tradición familiar 
                    que representa el amor y la unión en Navidad.
                    </p>
                    <p className="fst-italic text-muted">
                    "La mejor receta es la que se prepara con amor" - Lucy
                    </p>
                </div>
                </div>
            </div>

            
            <div className="text-center mb-4">
                <a href="/" className="btn btn-danger btn-lg">Volver al Inicio</a>
            </div>
        </div>

    );
}
export default Recetas;