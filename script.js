$('.input-keyword').on('keydown', function (e) {
  if (e.key === 'Enter') {
    const keyword = $(this).val();
    request(keyword);
  }
});

$('.search-button').on('click', function () {
  const keyword = $('.input-keyword').val();
  request(keyword);
});

function request(keyword) {
  $.ajax({
    url: `https://www.omdbapi.com/?apikey=b76b7724&s=${keyword}`,
    success: (result) => {
      console.log(result.Response);
      if (result.Response === 'True') {
        const movies = result.Search;

        let cards = '';

        movies.forEach((m) => {
          cards += showCards(m);
        });

        $('.cards-container').html(cards);

        $('.modal-detail-button').on('click', function () {
          $.ajax({
            url: `https://www.omdbapi.com/?apikey=b76b7724&i=${$(this).data('imdbid')}`,
            success: (result) => {
              const details = showMovieDetails(result);

              $('.modal-body').html(details);
            },
            error: (error) => {
              console.log(error.responseText);
            },
          });
        });
      } else {
        $('.cards-container').html(`<h3>${result.Error}</h3>`);
      }
    },
    error: (error) => {
      console.log(error.responseText);
    },
  });
}

function showCards(m) {
  return `
        <div class="col-3 my-3">
          <div class="card" style="width: 18rem">
            <img src="${m.Poster}" class="card-img-top" />
            <div class="card-body">
              <h5 class="card-title">${m.Title}</h5>
              <h6 class="card-subtitle mb-2 text-body-secondary">${m.Year}</h6>
              <a href="#" class="btn btn-primary modal-detail-button" data-bs-toggle="modal"
                  data-bs-target="#movieDetailModal" data-imdbid="${m.imdbID}">Show Details</a>
            </div>
          </div>
        </div>
    `;
}

function showMovieDetails(result) {
  return `
          <div class="container-fluid">
            <div class="row DetailModalBodyContainer">
               <div class="col-md-3">
                  <img src="${result.Poster}" class="img-fluid" />
                </div>

                <div class="col-md">
                  <ul class="list-group">
                    <li class="list-group-item"><h4>${result.Title} (${result.Year})</h4></li>
                    <li class="list-group-item">
                      <strong>Director: </strong>${result.Director}
                    </li>
                    <li class="list-group-item">
                      <strong>Actors: </strong>${result.Actors}
                    </li>
                    <li class="list-group-item">
                      <strong>Writer: </strong>${result.Writer}
                    </li>
                    <li class="list-group-item">
                      <strong>Plot: </strong><br />${result.Plot}
                    </li>
                  </ul>
                </div>
              
              </div>
            </div>
          `;
}
