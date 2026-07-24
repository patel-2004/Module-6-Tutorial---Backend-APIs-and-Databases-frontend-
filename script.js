//we are going to make an event listener.. it will trigger when the DOM is loaded (aka upon visiting webpage)
addEventListener("DOMContentLoaded", async function(){
    const response = await fetch("https://module-6-tutorial-backend-apis-and.onrender.com/api/songs")
    const songs = await response.json()

    let html = ""
    for (let song of songs){
        html += `<li><a href="details.html?id=${song._id}">${song.title} - ${song.artist}</a></li>`
    }

    document.querySelector("#songlist").innerHTML = html
})
