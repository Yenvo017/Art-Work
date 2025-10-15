//get the body element
//const body = document.body;

//---------------Lesson 13 API Art project-----------//

fetch("https://api.artic.edu/api/v1/artworks?limit=3")
.then((response) => {
    if (!response.ok){
        throw new Error("Fail")
    }
    return response.json();
})
.then((artWork)=>{
    // console.log("Art Work: ",artWork);
    const data = artWork.data;
    console.log(data);
    for (let i = 0; i < data.length; i++){
        console.log(data[i].title);
    }
}
)
