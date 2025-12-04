const btn = document.getElementById('btn');
let position = 0;

btn.addEventListener('click', function() {
    position += 100;
    btn.style.left = position + 'px';
});