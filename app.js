let menuListbar = document.getElementById('menuListbar')
function side() {
    const sidebar = document.getElementById('sidebar')
    sidebar.classList.toggle('active')
}
let sideMenu = document.getElementById('sideMenu')
let menu = [
    { title: 'Home', link: 'home.htm' },
    { title: 'About', link: 'about.htm' },
    { title: 'Menu', link: 'menu.htm' },
    { title: 'Events', link: 'events.htm' },
    { title: 'Chefs', link: 'chefs.htm' },
    { title: 'Gallery', link: 'gallery.htm' },
    { title: 'Droptown', link: 'droptown.htm' },
    { title: 'Contact', link: 'contact.htm' },
]
let choose = document.getElementById('chooseNamNam')
let chooseData = [
    {
        icons: "fa-solid fa-chart-simple",
        title: "Corporis voluptates officia eiusmod",
        desc: "Consequuntur sunt aut quasi enim aliquam quae harum pariatur laboris nisi ut aliquip",
    },
    {
        icons: "fa-regular fa-gem",
        title: "Ullamco laboris ladore lore pan",
        desc: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt",
    },
    {
        icons: "fa-solid fa-box",
        title: "Labore consequatur incidid dolore",
        desc: "Aut suscipit aut cum nemo deleniti aut omnis. Doloribus ut maiores omnis facere"
    },
];
chooseData.map(item => {
    choose.innerHTML += `
        <div class=" w-[90%] sm:w-[90%] md:w-[32%] lg:w-[32%] text-center m-auto  bg-white">
            <div class="pt-[20px]">
            <div 
                class="flex justify-center items-center text-[40px]  py-[20px] my-[20px] m-auto bg-[#d53535] rounded-full w-[70px] h-[70px]">
                <i class="fa-solid ${item.icons} text-white "></i>
            </div>
            </div>
            <h1 class="font-bold pb-[20px] py-[10px] leading-relaxed line-clamp-2">${item.title}</h1>
            <p class=" pb-[40px] py-[10px] px-[10px] leading-relaxed line-clamp-2" >${item.desc}</p>
        </div>`
})
let foods = document.getElementById('foods');
let foodData = [
    {
        img: "img/menu-item-1.png",
        name: "Magnam Tiste",
        text: "Lorem, deren, trataro, filede, nerada",
        price: 5.95
    },
    {
        img: "img/menu-item-2.png",
        name: "Aut Luia",
        text: "Lorem, deren, trataro, filede, nerada",
        price: 14.95
    },
    {
        img: "img/menu-item-3.png",
        name: "Est Eligendi",
        text: "Lorem, deren, trataro, filede, nerada",
        price: 8.95
    },
    {
        img: "img/menu-item-4.png",
        name: "Eos Luibusdam",
        text: "Lorem, deren, trataro, filede, nerada",
        price: 12.95
    },
    {
        img: "img/menu-item-5.png",
        name: "Eos Luibusdam",
        text: "Lorem, deren, trataro, filede, nerada",
        price: 12.95
    },
    {
        img: "img/menu-item-6.png",
        name: "Laboriosam Direva",
        text: "Lorem, deren, trataro, filede, nerada",
        price: 9.95
    }
];
foodData.map(item => {
    foods.innerHTML += `
        <div class=" w-[90%] sm:w-[90%] md:w-[40%] lg:w-[30%]  text-center m-auto  bg-white">
                <div class="pt-[20px]">
                    <div class="flex justify-center items-center text-[40px]  py-[20px] my-[20px] m-auto  w-[300px] h-[200px]">
                        <img src="${item.img}" alt="">
                    </div>
                </div>
                <h1 class=" pb-[20px] py-[40px] text-[20px]">${item.name}</h1>
                <p class=" pb-[10px] py-[2px] px-[10px] text-[#5f5e5e]  " >${item.text}</p>
                <p class=" pb-[40px] py-[6px] px-[10px] text-red-700 font-bold" >$${item.price}</p>
            </div>
        `;
});
menu.map(item => {
    menuListbar.innerHTML += `<li class="pr-[20px] text-[#5f5e5e] hover:text-[#d53535] text-[16px]"><a href="${item.link}"> ${item.title}</a></li>`
})
menu.map(item => {
    sideMenu.innerHTML += `<li class="pr-[20px] text-[#5f5e5e] hover:text-[#d53535] text-[16px]"><a href="${item.link}"> ${item.title}</a></li>`
})
let chefsBlock = document.getElementById('chefsBlock');
let chefData = [
    {
        img: "img/chefs-1.jpg",
        name: "Walter White",
        job: "Master Chef",
        text: "Velit aut quia fugit et et. Dolorum ea voluptate vel tempore tenetur ipsa quae aut. Ipsum exercitationem iure minima enim corporis et voluptate."
    },
    {
        img: "img/chefs-2.jpg",
        name: "Sarah Jhonson",
        job: "Patissier",
        text: "Quo esse repellendus quia id. Est eum et accusantium pariatur fugit nihil minima suscipit corporis. Voluptate sed quas reiciendis animi neque sapiente."
    },
    {
        img: "img/chefs-3.jpg",
        name: "William Anderson",
        job: "Cook",
        text: "Vero omnis enim consequatur. Voluptas consectetur unde qui molestiae deserunt. Voluptates enim aut architecto porro aspernatur molestiae modi."
    },
];
chefData.map(item => {
    chefsBlock.innerHTML += `
        <div>
            <div class="bg-white shadow-lg overflow-hidden">
                <div class="bg-gray-50 ">
                <img src="${item.img}" alt="Blog Post 1" class="w-full h-full object-cover" />
            </div>
            <div class="px-6 pb-10 mt-6 text-center">
                <h3 class="text-lg font-bold  text-slate-900 mb-3">${item.name}</h3>
                <h3 class="text-lg  text-slate-900 mb-3">${item.job}</h3>
                <p class="text-slate-600 text-[15px] leading-relaxed line-clamp-2">${item.text}</p>
            </div>
        </div>`
})





