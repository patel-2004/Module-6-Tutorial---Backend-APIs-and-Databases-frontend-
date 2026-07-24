addEventListener("DOMContentLoaded", async function(){
    document.querySelector("#updateBtn").addEventListener("click", updateSong)

    //grab the search params from the url after the question mark
    const urlparam = new URLSearchParams(window.location.search)
    const songID = urlparam.get('id')

    const response = await fetch("https://module-6-tutorial-backend-apis-and.onrender.com/api/songs/" + songID)
    if(response.ok){
        let song = await response.json()
        document.querySelector("#songId").value = song._id
        document.querySelector("#title").value = song.title
        document.querySelector("#artist").value = song.artist
        //date inputs need yyyy-mm-dd format, so we trim the ISO string
        document.querySelector("#released").value = song.releaseDate ? song.releaseDate.substring(0, 10) : ""
        document.querySelector("#popularity").value = song.popularity
        document.querySelector("#genre").value = song.genre ? song.genre.join(",") : ""
    }
})

async function updateSong(){
    //create song object from form fields
    const songID = document.querySelector("#songId").value
    const song = {
        title: document.querySelector("#title").value,
        artist: document.querySelector("#artist").value,
        releaseDate: document.querySelector("#released").value,
        popularity: document.querySelector("#popularity").value,
        genre: document.querySelector("#genre").value ?
            document.querySelector("#genre").value.split(",") : []
    }

    const response = await fetch("https://module-6-tutorial-backend-apis-and.onrender.com/api/songs/" + songID, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(song)
    })

    if(response.ok){
        alert("Updated Song")
    }
    else{
        document.querySelector("#error").innerHTML = "Cannot update song"
    }
}
