let input = document.getElementById("input");
        let btn = document.getElementById("btn");
        let gallery = document.getElementById("gallery");

        let key = "_WBHLRi7dOcsOvnOWiRLZlvf6fg2tvw0xxvbbHtsUoU";

        function showPhotos(photos) {
            gallery.textContent = "";

            if (photos.length === 0) {
                gallery.textContent = "Nuotraukų nerasta";
                return;
            }

            for (let photo of photos) {
                let div = document.createElement("div");

                let img = document.createElement("img");
                img.src = photo.urls.small;
                img.alt = photo.alt_description || "Nuotrauka";

                let author = document.createElement("a");
                author.textContent = photo.user.name + " / Unsplash";
                author.href = photo.user.links.html +
                    "?utm_source=galerija&utm_medium=referral";

                div.appendChild(img);
                div.appendChild(author);

                gallery.appendChild(div);
            }
        }

        async function randomPhotos() {
            try {
                let response = await fetch(
                    "https://api.unsplash.com/photos/random?count=8&content_filter=high&client_id=" + key
                );

                if (!response.ok) {
                    gallery.textContent = "Nepavyko gauti nuotraukų";
                    return;
                }

                let photos = await response.json();
                showPhotos(photos);

            } catch (error) {
                gallery.textContent = "Įvyko klaida";
            }
        }

        btn.onclick = async function () {
            gallery.textContent = "";

            if (input.value.trim() === "") {
                gallery.textContent = "Įveskite žodį";
                return;
            }

            try {
                let response = await fetch(
                    "https://api.unsplash.com/search/photos?query=" +
                    encodeURIComponent(input.value.trim()) +
                    "&per_page=8&content_filter=high&client_id=" + key
                );

                if (!response.ok) {
                    gallery.textContent = "Nepavyko gauti nuotraukų";
                    return;
                }

                let data = await response.json();
                showPhotos(data.results);

            } catch (error) {
                gallery.textContent = "Įvyko klaida";
            }
        };

        randomPhotos();