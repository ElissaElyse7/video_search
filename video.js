 function searchVideo() {

      let input = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

      let videos = document.querySelectorAll(".video-card");

      videos.forEach(function(video){

        let title = video.dataset.title.toLowerCase();

        if(title.includes(input)){
          video.style.display = "block";
        }else{
          video.style.display = "none";
        }

      });

    }