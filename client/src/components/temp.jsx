
const Temp = () => {
    document.addEventListener('DOMContentLoaded', function () {
        var influences = document.querySelectorAll('.influence');
        var parentDiv = document.querySelector('.parent-div');
        var p=document.querySelector(".p")
        influences.forEach(function (influence, index) {
          var blackSelector = influence.getAttribute('data-black');
          var blackDiv = document.querySelector(blackSelector);
          var mouseSpaceX = parseInt(influence.getAttribute('data-mouse-space-x')) || 140; // Default value is 140
          var mouseSpaceY = parseInt(influence.getAttribute('data-mouse-space-y')) || 140; // Default value is 140
          var isMouseOverBlack = false;
          var lastPosition = {
            x: 0,
            y: 0
          };
          var speedFactor = 2;
          var fadeOutTimer;
  
          influence.addEventListener('mouseenter', function () {
            clearTimeout(fadeOutTimer);
            blackDiv.style.position = 'absolute';
            blackDiv.style.display = 'block';
            blackDiv.style.left = "350px";
            blackDiv.style.top = "150px";
            blackDiv.style.zIndex = "10";
            blackDiv.style.opacity = "1";
            lastPosition = {
              x: event.clientX,
              y: event.clientY
            };
            isMouseOverBlack = false;
  
            // Change color of the p element to blue
            influence.style.color = "blue";
  
            // Change color of other elements to black
            influences.forEach(function (otherInfluence, otherIndex) {
              if (otherIndex !== index) {
                otherInfluence.style.color = "black";
              }
            });
          });
  
          influence.addEventListener('mouseleave', function () {
            if (!isMouseOverBlack) {
              fadeOutTimer = setTimeout(function () {
                
                const currentScale = parseFloat(getComputedStyle(blackDiv).transform.split(',')[3]) || 1;
      const newScale = currentScale === 1 ? 1 :0.5 ;
      blackDiv.style.transform = `translate(-25%, -25%) scale(${newScale})`;
                blackDiv.style.opacity = "0"; // Change opacity value when mouse leaves
              
                blackDiv.style.zIndex = "0";
                blackDiv.style.display = 'none';
  
                // Reset color of the p element to blueviolet
                
              }, 100);
  
              // Reset color of other elements to blueviolet
              influences.forEach(function (otherInfluence) {
                otherInfluence.style.color = "blueviolet";
              });
            }
          });
          fadeOutTimer = setTimeout(function () {
                  blackDiv.style.opacity = "0.3"; 
                  // Change opacity value when mouse leaves
            
                  blackDiv.style.zIndex = "0";
                  blackDiv.style.display = 'none';
                }, 30);
          blackDiv.addEventListener('mouseenter', function () {
            clearTimeout(fadeOutTimer);
            isMouseOverBlack = true;
            blackDiv.style.display = "block";
            blackDiv.style.transition = "scale 3s ease";
            blackDiv.style.transition = "0.5s ease";
            blackDiv.addEventListener('click', function () {
              isMouseOverBlack = true;
              const currentScale = parseFloat(getComputedStyle(blackDiv).transform.split(',')[3]) || 1;
      const newScale = currentScale === 1 ? 1 :0.5 ;
      blackDiv.style.transform = `translate(-25%, -25%) scale(${newScale})`;
      parentDiv.style.position="static"
               
                // blackDiv.style.top= "46%";
                // blackDiv.style.left= "50%";
       p.style.display="block"
                blackDiv.style.width = "85%";
               blackDiv.style.height = "95%";
           blackDiv.style.borderTopLeftRadius = "2rem";
          blackDiv.style.borderTopRightRadius = "2rem";
         
         
          setTimeout(() => {
      blackDiv.style.transition = "transform 0.5s ease";
    }, 3000);
          blackDiv.style.cursor = "pointer";
          blackDiv.style.position = "absolute";
            
            });
          });
  
          blackDiv.addEventListener('mouseleave', function () {
            if (!isMouseOverBlack) {
              fadeOutTimer = setTimeout(function () {
                // blackDiv.style.opacity = "0.3"; // Change opacity value when mouse leaves
                transform: scale(0.5);
                blackDiv.style.zIndex = "0";
                blackDiv.style.display = 'none';
                
                // Reset color of the p element to blueviolet
                influence.style.color = "blueviolet";
              }, 50);
  
              // Reset color of other elements to blueviolet
              influences.forEach(function (otherInfluence) {
                otherInfluence.style.color = "black";
              });
            }
          });
  
          document.querySelector('ul').addEventListener('mousemove', function (event) {
            if (!isMouseOverBlack) {
              var mouseX = event.clientX;
              var mouseY = event.clientY;
  
              var deltaX = (mouseX - lastPosition.x) / (10 * speedFactor);
              var deltaY = (mouseY - lastPosition.y) / (10 * speedFactor);
  
              lastPosition = {
                x: mouseX,
                y: mouseY
              };
  
              var translateXValue = mouseX - blackDiv.offsetWidth / 2 - mouseSpaceX + deltaX;
              var translateYValue = mouseY - blackDiv.offsetHeight / 2 - mouseSpaceY + deltaY;
  
              blackDiv.style.transform = `translate(${translateXValue}px, ${translateYValue}px)`;
            }
          });
  
          parentDiv.addEventListener('mouseleave', function () {
            // Reset color of all elements to blueviolet when mouse leaves parent-div
            influences.forEach(function (influence) {
              influence.style.color = "blueviolet";
            });
          });
        });
      });
  return (
    <div className="w-full" style={{ display: 'flex', justifyContent: 'end', alignItems: 'center' }}>
    <div className="parent-div ">
      <ul>
        <li>
          <p className="influence" data-black=".black-1" data-mouse-space-x="670" data-mouse-space-y="190">Influence 1</p>
        </li>
        <li>
          <p className="influence" data-black=".black-2" data-mouse-space-x="670" data-mouse-space-y="190">Influence 2</p>
        </li>
        <li>
          <p className="influence" data-black=".black-3" data-mouse-space-x="670" data-mouse-space-y="190">Influence 3</p>
        </li>
        <li>
          <p className="influence" data-black=".black-4" data-mouse-space-x="670" data-mouse-space-y="190">Influence 4</p>
        </li>
        <li>
          <p className="influence" data-black=".black-5" data-mouse-space-x="670" data-mouse-space-y="190">Influence 5</p>
        </li>
      </ul>
      <div className="black black-1"><p className="p" style={{ color: '#fcfcfc', display: 'none' }}>“C2C is creating a think tank in your pocket. Your closest collaborators iterate faster.”</p></div>
      <div className="black black-2"></div>
      <div className="black black-3"></div>
      <div className="black black-4"></div>
      <div className="black black-5"></div>
    </div>
  </div>
  )
}

export default Temp
