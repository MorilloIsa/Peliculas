import { useEffect, useState } from "react";
import Carrusel from '../components/Carrusel'
import { Link } from "react-router-dom";
const API = 'https://api.themoviedb.org/3/trending/movie/day?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-VE'; //tendencias cine';

const Inicio = () => {
    
    const [datos, setDatos] = useState([]); 
    const [loading, setLoading] = useState(true); 
    const [error, setError] = useState(null); 

    const getDatos = async () => {
        try {
            const response = await fetch(API);
            if (!response.ok) {
                throw new Error("HTTP error! status: " + response.status);
            }
            const data = await response.json();
            setDatos(data.results);
            console.log(data)
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };
    useEffect(() => {
        getDatos();
    }, []);

    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p>Cargando Personajes...</p>
            </div>
        );
    }
    if (error) {
        return (
            <div className="text-center py-5 text-danger">
                <h4>Error al cargar los Personajes</h4>
                <p>{error}</p>
            </div>
        );
    }
const ruta = "https://image.tmdb.org/t/p/w500";

  return (
    <div>
        <Carrusel/>
        <h4 className="text-center py-4">TENDENCIA EN EL CINE</h4>
        
        <div className="container">
            <div className="row">
                {datos.map((item)=>(

                
                <div className="col-6 col-md-4 col-lg-3 mb-3">
                    <div className="card">
                        <div className="card-header p-0">
                            <img src={ruta + item.poster_path} className="img-fluid" alt="..." />
                        </div>
                        <div className="card-body text-center">
                            <p>{item.title || item.name}</p>
                            <p>Popularidad: <span class="badge text-bg-danger">{item.popularity}</span> </p>
                        </div>
                        <div className="card-footer text-center ">
                            <Link to={`/detalle/${item.id}/${item.title}`} className="btn btn-outline-info btn-sm me-3">Detalle</Link>
                            <button className="btn btn-warning btn-sm" data-bs-toggle="modal" data-bs-target={`#${item.id}`} >Modal</button>
                        </div>

                    </div>

                    <div class="modal fade" id={item.id} tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                        <div class="modal-dialog   modal-lg">
                        <div class="modal-content">
                        <div class="modal-header">
                            <h1 class="modal-title fs-5" id="exampleModalLabel">{item.title}</h1>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div className="row">
                                <div className="col-md-4">
                                  <img src={ruta + item.poster_path} className="img-fluid" alt="..." />

                                </div>
                                <div className="col-md-8">
                                    <h2 className="text-center">{item.title}</h2>
                                    <p className="text-justify">{item.overview}</p>
                                </div>
                            
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                            
                        </div>
                        </div>
                    </div>
                    </div>
                </div>
            
                ))}

            </div>
        </div>
    </div>
  )
}



export default Inicio