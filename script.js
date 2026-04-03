let images = [
"snow.jpg",
"greenmounts.jpg",
"fogmounts.avif",
"clouds.jpg",
"mount.avif"
];




function showImage(){
    document.getElementById("sliderImage").src = images[i];

    document.getElementById("count").innerText =
    "Image " + (i+1) + " of " + images.length;
}




let i = 0;

showImage();


function nextImage(){

    if(i == images.length-1){
        i = 0;
    } else {
        i = i + 1;
    }

    showImage();
    
}




function previousImage(){

    if(i == 0){
        i = images.length-1;
    } else {
        i = i - 1;
    }

    showImage();
}