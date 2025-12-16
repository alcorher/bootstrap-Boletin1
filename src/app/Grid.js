export default function Grid() {
    return (
        <div className="container">
            <div className="row">
                <div className="col-md-4 col-sm-12 bg-warning col-lg-2" >
                    Column 1
                </div>
                <div className="col-md-4 col-sm-12 bg-success col-lg-2" >
                    Column 2
                </div>
                <div className="col-md-4 col-sm-12 bg-danger col-lg-2">
                    Column 3
                </div>
            </div>
            <div className="row">
                <div className="col-md-8 col-sm-12 bg-primary col-lg-4" >
                    Column 4
                </div>
                <div className="col-md-4 col-sm-12 bg-secondary col-lg-2">
                    Column 5
                </div>
            </div>
        </div>
    );
}
