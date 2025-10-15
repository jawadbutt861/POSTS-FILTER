let apiUrl = "https://jsonplaceholder.typicode.com/posts";
let btns = document.querySelector(".btns");
let container = document.querySelector(".container")

let btnsArray = ["All"];
let objArray = [];

async function getdata(){
    try{
       
        let data = await (await fetch(apiUrl)).json();
        data.map((items)=>{

            let obj = {
                userid : `${items.userId}`,
                title : `${items.title}`,
                description : `${items.body}`
            }
            objArray.push(obj);
            
            if(!btnsArray.includes(`${obj.userid}`)){
                btnsArray.push(obj.userid)
            }
        })

        btnsArray.map((item) =>{
            btns.innerHTML += `<button class="btn">${item}</button>`
            })

            function renderAll(){
            objArray.map((item)=>{
            container.innerHTML += `
            <div class="children">
            <h1>Title: ${item.title}</h1>
            <p>Description: ${item.description}</p>
            <p>UserId: ${item.userid}</p>
            </div>
            `;
            })
            }

            renderAll();

            let btn = document.querySelectorAll(".btn");

        btn.forEach((item,index)=>{
            item.addEventListener("click",()=>{
                console.log(index);
                
                if(index == 0){
                    container.innerHTML = " ";
                    renderAll();
                }
                else{
                    
                    let ids = objArray.filter((items)=>{
                        return items.userid == index;
                    })
                    console.log(ids);
                    
                    container.innerHTML = " ";

                    ids.map((itemsIds)=>{
                    container.innerHTML += `
                    <div class="children">
                    <h1>Title: ${itemsIds.title}</h1>
                    <p>Description: ${itemsIds.description}</p>
                    <p>UserId: ${itemsIds.userid}</p>
                    </div>
                    `;
                    })
                    
                }
            })
        })
           
    }
    catch(error){
        return error
    }
}
    // console.log(userIdArray);
    

getdata();