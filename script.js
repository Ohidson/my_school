const open_menu = document.getElementById('menu');
const close_menu = document.getElementById('times');
const menu_list = document.getElementById('menu_list')


const open = ()=>{
  menu_list.style.right = '0'
}


open_menu.addEventListener('click', open);

const close = ()=>{
  menu_list.style.right = '-250px'
}

close_menu.addEventListener('click', close);