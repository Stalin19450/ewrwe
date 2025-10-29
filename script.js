function showFloor(n) {
    const visible_name = 'floorplan' + n;
    const container = document.getElementById("floor_items");
    
    const allImages = container.getElementsByTagName('img');
    for (let img of allImages) {
        img.style.display = "none";
    }
    document.getElementById(visible_name).style.display = "block";
}