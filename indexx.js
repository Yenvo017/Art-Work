//get the body element
//const body = document.body;

//---------------Lesson 13 API Art project-----------//

document.getElementById('searchBttn');
const inputElement = document.getElementById('searchInput').value.trim();
const buttonElement = document.getElementById("button");

buttonElement.addEventListener("click",()=>{
const searchUrl = `https://api.artic.edu/api/v1/artworks/search?q=${inputElement.value}&query[term][is_public_domain]=true&fields=artist_title,date_display,image_id,thumbnail,title`;

fetch(searchUrl)
.then((response) => {
    if (!response.ok){
        throw new Error("Fail")
    }
    return response.json();
})
.then((data)=>{
    //console.log(json.data);
    for (let i = 0; i < data.length; i++){
    const artName = data[i];
    //const artNameElement = document.createElement("p");
   artNameElement.innerText = artName.image_id;
   // document.body.appendChild(userNameElement);
    // console.log("Art Work: ",artWork);
    // const data = artWork.data;
    // console.log(data);
    // for (let i = 0; i < data.length; i++){
    //     console.log(data[i].title);
    // }
    const imageUrl = `https://www.artic.edu/iiif/2/${artName.image_id}/full/843,/0/default.jpg`;
    console.log(imageUrl);
    }
})
})
