let key = "d087f40a";

        let input = document.createElement("input");
        input.type = "text";
        input.placeholder = "Įveskite filmo pavadinimą";
        document.body.appendChild(input);

        let btn = document.createElement("button");
        btn.textContent = "Search";
        btn.disabled = true;
        document.body.appendChild(btn);

        let results = document.createElement("div");
        results.id = "results";
        document.body.appendChild(results);

        input.oninput = function () {
            btn.disabled = input.value.trim() === "";
        };

        btn.onclick = async function () {
            results.textContent = "";

            if (input.value.trim() === "") {
                results.textContent = "Įveskite filmo pavadinimą";
                return;
            }

            try {
                let response = await fetch(
                    "https://www.omdbapi.com/?apikey=" + key +
                    "&s=" + encodeURIComponent(input.value.trim()) +
                    "&type=movie"
                );

                let data = await response.json();

                if (data.Response === "False") {
                    results.textContent = "Filmas nerastas: " + data.Error;
                    return;
                }

                for (let movie of data.Search) {
                    let card = document.createElement("div");
                    card.className = "card";

                    let img = document.createElement("img");

                    if (movie.Poster !== "N/A") {
                        img.src = movie.Poster;
                        card.appendChild(img);
                    } else {
                        let message = document.createElement("p");
                        message.textContent = "Plakato nėra";
                        card.appendChild(message);
                    }

                    let title = document.createElement("h3");
                    title.textContent = movie.Title;

                    let year = document.createElement("p");
                    year.textContent = "Metai: " + movie.Year;

                    card.appendChild(title);
                    card.appendChild(year);

                    results.appendChild(card);
                }

            } catch (error) {
                results.textContent = "Nepavyko gauti duomenų";
            }
        };