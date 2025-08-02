const statusbtn=document.querySelector('.btn-success');

  function showStatus(){
    alert("Your issue has been reported successfully!");
  }

  statusbtn.addEventListener('click', showStatus);