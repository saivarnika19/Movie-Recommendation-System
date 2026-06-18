function recommendMovie(){

    const genre =
    document.getElementById("genre").value;

    const result =
    document.getElementById("result");

    const movies = {

        action: [
            "John Wick",
            "Mad Max: Fury Road",
            "The Dark Knight"
        ],

        comedy: [
            "3 Idiots",
            "The Mask",
            "Home Alone"
        ],

        horror: [
            "The Conjuring",
            "Insidious",
            "IT"
        ],

        romance: [
            "Titanic",
            "The Notebook",
            "La La Land"
        ],

        scifi: [
            "Interstellar",
            "Avatar",
            "Inception"
        ]
    };

    if(!genre){
        result.innerHTML =
        "Please select a genre.";
        return;
    }

    let output =
    "<h3>Recommended Movies:</h3><ul>";

    movies[genre].forEach(movie => {
        output += `<li>${movie}</li>`;
    });

    output += "</ul>";

    result.innerHTML = output;
}