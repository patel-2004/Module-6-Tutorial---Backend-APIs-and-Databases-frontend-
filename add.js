addEventListener("DOMContentLoaded", function(){
    document.querySelector("#addBtn").addEventListener("click", addSong)
})

async function addSong(){
    //create song object from form fields
    const song = {
        title: document.querySelector("#title").value,
        artist: document.querySelector("#artist").value,
        releaseDate: document.querySelector("#released").value,
        popularity: document.querySelector("#popularity").value,
        genre: document.querySelector("#genre").value ?
            document.querySelector("#genre").value.split(",") : []
    }

    const response = await fetch("https://module-6-tutorial-backend-apis-and.onrender.com/api/songs", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(song)
    })

    if(response.ok){
        alert("Added Song")
        document.querySelector("#title").value = ""
        document.querySelector("#artist").value = ""
        document.querySelector("#released").value = ""
        document.querySelector("#popularity").value = ""
        document.querySelector("#genre").value = ""
    }
    else{
        document.querySelector("#error").innerHTML = "Cannot add song"
    }
}
