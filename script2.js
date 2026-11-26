 let input = document.getElementById("input");
        let btn = document.getElementById("btn");
        let results = document.getElementById("results");

        input.oninput = function () {
            if (input.value.trim() !== "") {
                btn.disabled = false;
            } else {
                btn.disabled = true;
            }
        };

        btn.onclick = async function () {
            results.textContent = "";

            try {
                let response = await fetch(
                    "https://countries.dev/name/" + encodeURIComponent(input.value.trim())
                );

                if (!response.ok) {
                    results.textContent = "Valstybė nerasta";
                    return;
                }

                let countries = await response.json();

                for (let country of countries) {
                    let div = document.createElement("div");

                    let flag = document.createElement("img");
                    flag.src = country.flags.svg;
                    flag.width = 100;

                    let name = document.createElement("h2");
                    name.textContent = country.name;

                    let capital = document.createElement("p");
                    capital.textContent = "Sostinė: " + country.capital;

                    div.appendChild(flag);
                    div.appendChild(name);
                    div.appendChild(capital);

                    results.appendChild(div);
                }
            } catch (error) {
                results.textContent = "Nepavyko gauti duomenų";
                console.log(error);
            }
        };