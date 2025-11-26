const revealBtn=document.querySelector('.reveal-btn');
const hiddenContent=document.querySelector('.hidden-content');
// console.log(hiddenContent.classList);
function revealContent() {
  
    
    if(hiddenContent.classList.contains('reveal-btn')) {
        
        hiddenContent.classList.remove('reveal-btn');
    } else {
          console.log("lorem ipsum");
        hiddenContent.classList.add('reveal-btn');
    }
}
console.log(revealBtn);

revealBtn.addEventListener('click',revealContent);

