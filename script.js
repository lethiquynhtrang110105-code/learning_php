let title = document.getElementById("title");
title.style.color = "blue"; 
let paragraphs = document.getElementsByTagName("p");
paragraphs[0].style.fontSize = "20px"; // Thay đổi kích thước chữ đoạn đầu tiên
let descriptions = document.getElementsByClassName("description");
descriptions[1].style.fontWeight = "bold"; // Làm đậm đoạn thứ hai
let firstItem = document.querySelector("#list li");
firstItem.style.backgroundColor = "yellow"; // Đổi màu nền phần tử đầu tiên
let allItems = document.querySelectorAll("#list li");
allItems.forEach(item => {
 item.style.margin = "10px"; // Tăng khoảng cách giữa các mục
});
function changeText() {
title.textContent = "Nội dung đã thay đổi!";
 descriptions[0].classList.add("highlight"); // Thêm class CSS để đổi màu chữ
}