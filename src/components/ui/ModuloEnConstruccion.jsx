export default function ModuloEnConstruccion({
  titulo,
  icono = 'bi-cone-striped',
}) {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-9 col-lg-6">
          <div className="card text-center">
            <div className="card-body py-5">
              <i
                className={`bi ${icono} display-4 text-warning`}
                aria-hidden="true"
              />
              <h1 className="h4 mt-3 mb-2">{titulo}</h1>
              <p className="text-secondary mb-3">
                Este módulo está en construcción. El mister ya está trabajando en
                él.
              </p>
              <span className="badge text-bg-warning">Próximamente</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}