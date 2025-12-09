function ArbolNavideño()
{
    return(
        <div className="contenido">
            
            <div className="text-center my-4">
                <h1 className="text-success">🎄 El Árbol de Navidad 🎄</h1>
                <p className="fs-5">La tradición más hermosa de la Navidad</p>
            </div>

            <div className="row mb-4">
                <div className="col-md-6 mb-3">
                <div className="bg-light p-4 rounded text-center">
                    <div className="display-1 mb-3">🎄</div>
                    <h3>Árbol Navideño 2025</h3>
                    <p>Decora tu árbol con amor y alegría</p>
                </div>
                </div>
                
                <div className="col-md-6 mb-3">
                <div className="card">
                    <div className="card-body">
                    <h5 className="card-title text">Sobre los Árboles de Navidad</h5>
                    <p className="card-text">
                        El árbol de Navidad es una tradición que representa la vida, 
                        la esperanza y la alegría de la temporada navideña.
                    </p>
                    <ul>
                        <li className="lista2">Se decora con luces, esferas y estrellas</li>
                        <li className="lista2">La estrella en la punta representa la Estrella de Belén</li>
                        <li className="lista2">Los regalos se colocan debajo del árbol</li>
                    </ul>
                    </div>
                </div>
                </div>
            </div>

            <h3 className="text-center mb-3">🎀 Decoraciones para tu Árbol</h3>
            
            <div className="row mb-4">
               
                <div className="col-md-3 mb-3">
                <div className="card text-center border-danger">
                    <div className="card-body">
                    <div className="fs-1 mb-2">🔴</div>
                    <h5 className="card-title text">Esferas Rojas</h5>
                    <p className="card-text small">Representan el amor y la pasión navideña</p>
                    <button className="btn btn-outline-success btn-warning">Agregar al Árbol</button>
                    </div>
                </div>
                </div>
                
                
                <div className="col-md-3 mb-3">
                <div className="card text-center border-warning">
                    <div className="card-body">
                    <div className="fs-1 mb-2">⭐</div>
                    <h5 className="card-title text">Estrella</h5>
                    <p className="card-text small">La estrella guía que ilumina la Navidad</p>
                    <button className="btn btn-outline-success btn-warning">Agregar al Árbol</button>
                    </div>
                </div>
                </div>
                
               
                <div className="col-md-3 mb-3">
                <div className="card text-center border-info">
                    <div className="card-body">
                    <div className="fs-1 mb-2">💡</div>
                    <h5 className="card-title text">Luces</h5>
                    <p className="card-text small">Iluminan el camino de la esperanza navideña</p>
                    <button className="btn btn-outline-success btn-warning">Agregar al Árbol</button>
                    </div>
                </div>
                </div>
                
                <div className="col-md-3 mb-3">
                <div className="card text-center border-primary">
                    <div className="card-body">
                    <div className="fs-1 mb-2">🔔</div>
                    <h5 className="card-title text">Campanas</h5>
                    <p className="card-text small">Anuncian la llegada de la alegría navideña</p>
                    <button className="btn btn-outline-success btn-warning">Agregar al Árbol</button>
                    </div>
                </div>
                </div>
                
            </div>

            
            <div className="row mb-4">
                <div className="col-md-8 mx-auto">
                <div className="bg-success text-white p-3 rounded">
                    <h4 className="text-center">🌲 ¿Cómo decorar tu árbol?</h4>
                    <ol className="mt-3">
                    <li className="lista3">Coloca las luces primero (de arriba hacia abajo)</li>
                    <li className="lista3">Añade las esferas grandes en la parte inferior</li>
                    <li className="lista3">Coloca las esferas pequeñas en la parte superior</li>
                    <li className="lista3">Pon la estrella o ángel en la punta</li>
                    <li className="lista3">¡Disfruta de tu árbol decorado!</li>
                    </ol>
                </div>
                </div>
            </div>
           
            <div className="text-center mb-4">
                <a href="/" className="btn btn-success">Volver al Inicio</a>
            </div>
        </div>
    );
}
export default ArbolNavideño;