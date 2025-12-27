let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");

// console.log(title, price, taxes, ads, discount, total, count, category, submit);
//get Total 
 
function getTotal()
{
    if(price.value != '')
    {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = "#040";
    }else
    {
        total.innerHTML = '';
        total.style.background = "#a00d02";
    }
}

// create Product 

 let dataPro ;
if (localStorage.product != null)
{
    dataPro = JSON.parse(localStorage.product);
}else
{
    dataPro =   [];
}


 submit.onclick = function(){
    let newPro = {
        title: title.value.toLowerCase(),
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value.toLowerCase()
    };

    // count of products
    // logic Update 
    // clean data inputs validation 

  if (newPro.title != '' && newPro.price != '' && newPro.category != '' && newPro.count < 100) {
      if (mood === 'create') {
          if (newPro.count >1)
      {
          for (let i = 0; i < newPro.count; i++) {
              dataPro.push(newPro);
          }
      } else {
          dataPro.push(newPro);
      }
      } else {
  
          dataPro[indexUpdate] = newPro;
          mood = 'create';
          submit.innerHTML = "Create";
          count.style.display = "block";
        }
        clearData();
  } else{
    alert("Please Fill in the required fields: Title, Price, Category and Count less than 100");
  }


    

    // save to local storage

    localStorage.setItem('product', JSON.stringify(dataPro));

    ShowData();
 }





// clear inputs data after add


function clearData(){
title.value='';
price.value='';
taxes.value='';
ads.value='';
discount.value='';

    total.innerHTML = '';

count.value='';
category.value='';



}



// read data 


    function ShowData()
    {
    getTotal();
        let table = '';
        for(let i =0 ;i<dataPro.length;i++)
            
            {
            // table=dataPro[i].title;
            // console.log(table);
            table += `
             <tr>
                        <td>${i+1}</td>
                        <td>${dataPro[i].title.toLowerCase()}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxes}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].category.toLowerCase()}</td>
                        <td><button onclick="updateData(${i})" id="update">update</button></td>
                        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
                    </tr>
            
            `;
        }

        let btnDeleteAll = document.getElementById("deleteAll");
        document.getElementById('tBody').innerHTML= table ;
            if (dataPro.length>0) {
                btnDeleteAll.innerHTML = `
                <button onclick="deleteAll()" id="deleteAll">Delete All (${dataPro.length})</button>
                `;
            } else {
                btnDeleteAll.innerHTML = "";
            }
    }

    // علشان تتنيها شغاله على طول 
    ShowData();








    
    
// delete product
   function deleteData(i)
   {
    console.log(i);
        dataPro.splice(i,1);
        localStorage.product = JSON.stringify(dataPro);
        ShowData();

   }



// Delete All Products
function deleteAll()
{
    localStorage.clear();
    dataPro.splice(0);
    ShowData();
}

    let mood = 'create';
    let indexUpdate;

// update  product
function updateData(i){
    mood = 'update';
    indexUpdate = i;
    
    scroll({
        top:0,
        behavior:"smooth"
    });
    title.value = dataPro[i].title.toLowerCase();
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    getTotal();
    count.style.display = "none";
    category.value = dataPro[i].category;
    submit.innerHTML = "Update";
   }


// search product by title or category

let searchMood = 'title';
function getSearchMood(id){
   let search = document.getElementById('search');
    if (id === 'searchTitle') {
        searchMood = 'title';
        
    } else {
        searchMood = 'category';
    }
    search.placeholder = ' Search By  '+searchMood.toUpperCase();
    search.focus();
    search.value = '';
    ShowData();


}



function SearchData(value){
    let table = '';
    for (let i = 0; i < dataPro.length; i++) {
        if (searchMood === 'title') {
                if (dataPro[i].title.includes(value.toLowerCase()))  {
            
            table += `
             <tr>
                        <td>${i+1}</td>
                        <td>${dataPro[i].title.toLowerCase()}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxes}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].category.toLowerCase()}</td>
                        <td><button onclick="updateData(${i})" id="update">update</button></td>
                        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
                    </tr>
            
            `;
        }
    
} else {
     
                if (dataPro[i].category.includes(value.toLowerCase()))  {
            
            table += `
             <tr>
                        <td>${i+1}</td>
                        <td>${dataPro[i].title.toLowerCase()}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxes}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].category.toLowerCase()}</td>
                        <td><button onclick="updateData(${i})" id="update">update</button></td>
                        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
                    </tr>
            
            `;
        }
    }


}



document.getElementById('tBody').innerHTML= table ;

        
}
