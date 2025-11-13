    $(document).ready(function(){
      $("#addTask").click(function(){
        let task = $("#taskInput").val().trim();
        if(task !== ""){
          $("#taskList").append(`<li>${task} <span class="delete">✖</span></li>`);
          $("#taskInput").val('');
        }
      });

      // Toggle complete
      $("#taskList").on("click", "li", function(){
        $(this).toggleClass("completed");
      });

      // Delete task
      $("#taskList").on("click", ".delete", function(event){
        event.stopPropagation();
        $(this).parent().fadeOut(300, function(){ $(this).remove(); });
      });
    });