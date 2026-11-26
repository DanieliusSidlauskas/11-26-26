async function rodyti() {
            let atsakymas = await fetch("https://coffee.alexflipnote.dev/random.json");
            let data = await atsakymas.json();
            document.getElementById("foto").src = data.file;
        }