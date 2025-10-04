let next = document.querySelector('.next');
let prev = document.querySelector('.prev');

next.addEventListener('click', function() {
    let items = document.querySelectorAll('.item');
    document.querySelector('.slide').appendChild(items[0]);
});

prev.addEventListener('click', function() {
    let items = document.querySelectorAll('.item');
    document.querySelector('.slide').prepend(items[items.length - 1]);
});

document.querySelectorAll(".item .see-btn").forEach(button => {
    button.addEventListener("click", (e) => {
        let cityId = e.target.closest(".item").id;
        window.location.href = cityId.toLowerCase() + ".html";
    });
});
