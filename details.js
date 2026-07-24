addEventListener("DOMContentLoaded", async function(){
    //grab the search params from the url after the question mark
    const urlparam = new URLSearchParams(window.location.search)
    const songID = urlparam.get('id')

    const response = await fetch("https://module-6-tutorial-backend-apis-and.onrender.com/api/songs/" + songID)
    const song = await response.json()

    let heading = `${song.title}`
    document.querySelector("h1").innerHTML = heading

    let html = ""
    html += `
        <h3>Artist - ${song.artist}</h3>
        <p>Popularity - ${song.popularity}</p>
        <p>Release Date - ${song.releaseDate}</p>
    `
    document.querySelector("div").innerHTML = html

    document.querySelector("#editLink").href = "edit.html?id=" + songID
})
