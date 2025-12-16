export default function Card() {
    return (
        <div className="card" style={{width: "18rem"}}>
            <img src="https://imgs.search.brave.com/j-aN33zcGtgn1mLAKPx30-DH2fO5aEz4c9PNbvbxxNw/rs:fit:200:200:1:0/g:ce/aHR0cHM6Ly9tb2pv/LmdlbmVyYWxtaWxs/cy5jb20vYXBpL3B1/YmxpYy9jb250ZW50/L0FhUU9mclMxUmtX/b1FMSmRURUNHMXdf/Z21pX2hpX3Jlc19q/cGVnLmpwZWc_dj0w/OTQyYjgwMSZ0PTQx/NzViODhkZGRhNzQz/MjViZTM1MjE1MTM1/OTAxNTMy" className="card-img-top" alt="Placeholder Image"/>
            <div className="card-body bg-success text-white">
                <h5 className="card-title">Papas Fritas</h5>
                <p className="card-text">  Texto de relleno Texto de relleno Texto de relleno Texto de relleno Texto de relleno Texto de relleno  </p>
                <a href="#" className="btn btn-primary">Boton</a>
                <div className="card-footer text-white">
                    <div className="badge bg-danger rounded-pill">
                        Dificil
                    </div>
                    <div className="badge bg-warning text-dark rounded-pill mx-2">
                        30 Minutos  
                    </div>
                </div>
            </div>
        </div>
    );
}