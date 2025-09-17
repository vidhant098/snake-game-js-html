let canvas = document.querySelector('canvas');
let pen = canvas.getContext("2d");

let cell = 50;
 let SnakeCell = [[0, 0]];                                        // Snake starts with one cell 
  let direction="right"; 
   let gameover =  false  ; 
    let score =  0 ;

   let id  = setInterval(() =>
 {
  update();
  draw();
}, 200);
  
 

let random  = generateRandomCell() ; 
     // for generating  food  ;
    
    //  code for  use of keyboard key 
 
document.addEventListener("keydown" , (e)=>{ 
 
  if(e.key=="ArrowUp"){
     direction = 'up'
  }
   else if(e.key=="ArrowDown")
   {
     direction = 'down' ; 
   } 

    else if( e.key =="ArrowLeft") {
       direction='left'; 
    }
     else if(e.key=="ArrowRight"){
      direction='right'
     }
 })




function draw() {
   
   if( gameover== true )
   {
     clearInterval(id) ; 

    pen.font= '40px sans-serif' ; 
     pen.fillText('Game-over' ,  450 , 250 ) ; 
     
      return ; 

   }
      pen.clearRect(0, 0,  canvas.width , canvas.height  ) ; // clr screen first
       for (let i of SnakeCell) {
        pen.fillStyle = "red";
          pen.fillRect(i[0], i[1], cell, cell); 

  } 

   pen.fillStyle="green";
   pen.fillRect(random[0], random[1], cell, cell);

    pen.fillStyle="white"
    pen.font = '40px sans-serif';
    pen.fillText( ` score: ${score}`,110,50);
}

function update() {
  let headx = SnakeCell[SnakeCell.length - 1][0];
  let heady = SnakeCell[SnakeCell.length - 1][1];

                                                            // move only right
  let newx = headx + cell;
  let newy = heady; 
                                                            //   move snake using 4keys (up  , down left& right )
   
  if(direction=='right')
  {
     newx= headx+cell 
     newy = heady;   

     if(newx==1000)
     {
       gameover= true  ;
     }
  } 
    
   if(direction=='left')
  {
     newx= headx-cell 
     newy = heady;  

      if(newx<0 )
      {
         gameover=true ;
      }
  }  
   else if(direction=='up')
   {
      newx = headx ; 
       newy = heady-cell  ; 
      
       if(newy<0)
       {
          gameover=true ;
       }
   } 

    else if(direction=='down')
   {
      newx = headx ; 
       newy = heady+cell  ;  

        if(newy== 600)
        {
           gameover=true ;
        }
        
   }   
  
     SnakeCell.push([newx, newy]); // add new head

    if(newx==random[0] && newy == random[1]){
       random=  generateRandomCell() ; 
        score+= 1  ; 
        // snake grows -> do not remove tail
    }
    else {
      SnakeCell.shift();            // remove tail only if no food eaten
    }
}  
   



  //   for generating food randomly 
 function generateRandomCell()
 {
   return [
     Math.round(Math.random()*(950)/cell)*cell ,  
           Math.round(Math.random()*(550)/cell)*cell ,        
   ]
 } 
  
  console.log(generateRandomCell()) ; 


















































//  let canvas = document.querySelector('canvas');
// let pen = canvas.getContext("2d");

// let cell = 50;
//  let SnakeCell = [[0, 0]]; 
//                                        // Snake starts with one cell 
//   let direction="right"; 

//    let gameover =  false  ; 

//     let score =  0 ;

//    let id  = setInterval(() =>
//  {
//   update();
//   draw();
// }, 200);
  
 

// let random  = generateRandomCell() ; 
//      // for generating  food  ;
 
    
//     //  code for  use of keyboard key 
 
// document.addEventListener("keydown" , (e)=>{ 
 
//   if(e.key=="ArrowUp"){
//      direction = 'up'
//   }

//    else if(e.key=="ArrowDown")
//    {
//      direction = 'down' ; 
//    } 

//     else if( e.key =="ArrowLeft") {
//        direction='left'; 
//     }
//      else direction= 'right'
//  })




// function draw() {
   
    
    
//  pen.fillRect(random[0] , random[1] , cell , cell )  
//   pen.style="red" ;

//    if( gameover== true )
//    {
//      clearInterval(id) ; 

//     pen.font= '40px sans-serif' ; 
//      pen.fillText('Game-over' ,  450 , 250 ) ; 
     
//       return ; 

//    }
//       pen.clearRect(0, 0,  canvas.width , canvas.height  ) ; // clr screen first
//        for (let i of SnakeCell) {
//         pen.fillStyle = "red";
//           pen.fillRect(i[0], i[1], cell, cell); 

//   } 

//     pen.font = '40px sans-serif';
//         pen.fillText(`${score}`,110,50);
//                pen.fillStyle="white"
// }

// function update() {
//   let headx = SnakeCell[SnakeCell.length - 1][0];
//   let heady = SnakeCell[SnakeCell.length - 1][1];

//                                                             // move only right
//   let newx = headx + cell;
//   let newy = heady; 
  
//                                                           //   move snake using 4keys (up  , down left& right )
   
//   if(direction=='right')
//   {
//      newx= headx+cell 
//      newy = heady;   

//      if(newx==1000)
//      {
//        gameover= true  ;
//      }
//   } 
    
//    if(direction=='left')
//   {
//      newx= headx-cell 
//      newy = heady;  

//       if(newx<0 )
//       {
//          gameover=true ;
//       }
//   }  
//    else if(direction=='up')
//    {
//       newx = headx ; 
//        newy = heady-cell  ; 
      
//        if(newy<0)
//        {
//           gameover=true ;
//        }
//    } 

//     else if(direction=='down')
//    {
//       newx = headx ; 
//        newy = heady+cell  ;  

//         if(newy== 600)
//         {
//            gameover=true ;
//         }
        
//    }   
  
 


//      SnakeCell.push([newx, newy]); // add new head

//     if(newx==random[0] && newy == random[1]){
   
//        random=  generateRandomCell() ; 
//         score+= 1  ; 
//     }
//   SnakeCell.shift();    
//   console.log(generateRandomCell()) ;          // remove tail (so snake length stays same)
// }  
   



//   //   for generating food randomly 
//  function generateRandomCell()
//  {
//    return [
//      Math.round(Math.random()*(1000)/cell)*cell ,  
//            Math.round(Math.random()*(500)/cell)*cell ,        
//    ]
//  } 
  
//   console.log(generateRandomCell()) ; 
 