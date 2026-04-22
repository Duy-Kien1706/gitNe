const medicines = [
{
    id: 1,
    name: "Paracetamol",
    function: "Giảm đau, hạ sốt",
    expiry: "12 November 2028",
    image_url: "https://cdn.ecommercedns.uk/files/8/233348/2/23689972/panadolextrasoluble.jpg"
},
{
    id: 2,
    name: "Strepsils",
    function: "Giảm đau họng",
    expiry: "10 October 2027",
    image_url: "https://trungtamthuoc.com/images/item/thuoc-dau-hong-8.jpg"
},
{
    id: 3,
    name: "Vitamin C",
    function: "Tăng sức đề kháng",
    expiry: "01 January 2029",
    image_url: "https://product.hstatic.net/1000288770/product/vitamin_c_500mg_3c56e4c7f7e94f0b8bda76e0eebc6e2b.jpg"
},
{
    id: 4,
    name: "Amoxicillin",
    function: "Kháng sinh điều trị nhiễm khuẩn",
    expiry: "05 May 2026",
    image_url: "https://cdn.nhathuoclongchau.com.vn/unsafe/800x0/filters:quality(90)/https://cms-prod.s3-sgn09.fptcloud.com/amoxicillin_500mg_2_9c55bbfd66.jpg"
},
{
    id: 5,
    name: "Panadol Extra",
    function: "Giảm đau mạnh",
    expiry: "20 December 2028",
    image_url: "https://cdn.ecommercedns.uk/files/8/233348/2/23689972/panadolextrasoluble.jpg"
}
]

const productList = document.getElementById("productList")
const searchInput = document.getElementById("searchInput")

function renderProducts(list){
    productList.innerHTML = ""

    list.forEach(function(item){
        productList.innerHTML += `
        <div class="d-flex gap-x-3">
            <img src="${item.image_url}" width="100">
            <div>
                <h3>${item.name}</h3>
                <p class="text-color-grey">${item.function}</p>
                <p class="text-color-grey">${item.expiry}</p>
            </div>
        </div>
        `
    })
}

renderProducts(medicines)


searchInput.addEventListener("keyup", function(){

    const keyword = searchInput.value.toLowerCase()

    const filtered = medicines.filter(function(item){
        return item.name.toLowerCase().includes(keyword)
    })

    renderProducts(filtered)
})