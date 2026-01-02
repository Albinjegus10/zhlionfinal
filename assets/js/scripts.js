document.addEventListener('DOMContentLoaded', function() {
    fetch('header.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('include-header').innerHTML = data;
        });
   
    fetch('footer.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('include-footer').innerHTML = data;
        });
});