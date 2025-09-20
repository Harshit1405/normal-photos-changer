let slider = document.getElementById("slide");

let next = document.getElementById("next");

let prev = document.getElementById("prev");

let start = document.getElementById('start')

let stoper = document.getElementById('stoper');

let image = [
    "https://m.media-amazon.com/images/I/71Ffxr1fHvL._UF894,1000_QL80_.jpg",
    "https://cdn.pixabay.com/photo/2024/11/08/12/57/cat-9183327_1280.jpg",
    "https://cdn.pixabay.com/photo/2025/09/08/04/04/bearded-dragon-9821326_1280.jpg",
    "https://cdn.pixabay.com/photo/2025/08/08/10/39/garlic-9762451_1280.jpg",
    "https://play-lh.googleusercontent.com/YrgZGbIvTLCfthIbrBgbibvSS--NxsRnD7-0kivZSFfm5zeLRLiM7zGqNWjrmMYTaUg",
    "https://www.shutterstock.com/image-vector/vector-cute-baby-panda-cartoon-600nw-2427356853.jpg"
];


let index = 0;
let intervalId = null; //stat btn ke liye  setInterval ko store krne ke liye

function showImage(i) {
    slider.src = image[i];
}

showImage(index); // first image

next.onclick = () => {
    index++;
    if (index >= image.length) {
        index = 0;
    }
    showImage(index);
};

prev.onclick = () => {
    if (index > 0) {
        index--;
    } else {
        index = image.length - 1;
    }
    showImage(index);
};

start.onclick = () => {
    if (intervalId === null) { //dubbal click se bchane ke liye
        intervalId = setInterval(() => {
            index++;
            if (index >= image.length) {
                index = 0;
            }
            showImage(index);
        }, 1000); //1sec. me image change
    }
};

stoper.onclick = () => {
    clearInterval(intervalId);
    intervalId = null;
};
