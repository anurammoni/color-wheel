let bubble = [];
let numBubbles = 12; //change to slider?
let rotation = 0;
  let r = 20;       // Circle radius

let img;
let offset = 0;


function preload() {
  img = loadImage('abscomp.jpeg'); 
}

function setup() {
  createCanvas(600, 650);
  noStroke();
  // fill(255,50);
  colorMode(HSB, 100);
  // x = width/2;       // Circle center x
  // y = height/2;       // Circle center y
  verts = 100;   // Number of vertices for drawing the circle
  wobbleSlider = createSlider(0, 100, 100, 1);   // How much the circle radius can vary
  smthSlider = createSlider(30, 100, 100, 1);     // How smooth the noise function is (higher is smoother)
  satSlider = createSlider(20, 100, 100, 1);
  valSlider = createSlider(20, 99, 99, 1);
  tintSlider = createSlider(0,100,100,1);

  wobbleSlider.addClass("mySliders");
  smthSlider.addClass("mySliders");
  satSlider.addClass("mySliders");

  valSlider.addClass("mySliders");
  tintSlider.addClass("mySliders");


  t = 1;
  


  
  for (i=0; i < numBubbles; i++){
            
    let angle = (i) * 2*PI/numBubbles+rotation;
    let radR = angle;
    let radX = 135*cos(angle);
    let radY = 135*sin(angle);
    
//create bubble
    bubble[i] = new Bubble(radX+width/2, radY+height/3, i/numBubbles*100, saturation, brightness+5/saturation);
    
//         bubble[i] = new Bubble(120*cos(i)+width/2, 120*sin(i)+height/2, 30, 30, 120);
  }
}

class Bubble {
  constructor (x,y,h,s,b) {
    this.x = x;
    this.y = y;
    this.h = h;
    this.s = s;
    this.b = b;
 
  }
    show() {
      strokeWeight(0);
    let wobble = wobbleSlider.value()
    let smth = smthSlider.value();
    let saturation = satSlider.value();
      this.s = saturation;
    let brightness = valSlider.value();
      this.b = brightness;    

      t += 0.001
      fill(this.h,this.s,this.b,80);
      
      
    beginShape()
      for(let i = 0; i < verts; i++){
        let f = noise(50*cos(i/verts*2*PI)/smth + t, 50*sin(i/verts*2*PI)/smth + t)
        vertex(this.x + (r+wobble*f) * cos( (i/verts) * 2 * PI ), this.y + (r+wobble*f) * sin( (i/verts) * 2 * PI ) )
      }
    endShape(CLOSE)
  }
  
  hoverRect () {
    for (let i = 0; i < 5; i++){

      push();
      fill(this.h,this.s-i*10,this.b+i*20,80);
      rect(50*(i+1)+width/2-175,450,50,50, 10);
       pop();
      
      let bri = valSlider.value();

      push();
      fill(this.h,this.s-i*15,this.b-i*bri/4,80);
      rect(50*(i+1)+width/2-175,510, 50, 50, 10);
      pop();
      
      let sat = satSlider.value();
      
      push();
      fill(this.h, this.s-i*sat/4,this.b-i*1,80);
      rect(50*(i+1)+width/2-175,570,50,50, 10);
      pop();
      
      
    }  
  }
  
}

function draw() {
  
    background(220);
// image(img, 260,0, 600, 400);
  //    let size = 20; // Size of pixel blocks (smaller = higher quality, slower)
  
  // for (let x = 0; x < width; x += size) {
  //   for (let y = 0; y < height; y += size) {
  //     // Create wave effect based on distance and frameCount
  //     let d = dist(x, y, width / 2, height / 2);
  //     let angleOffset = map(d, 0, width, -PI, PI);
      
  //     // Calculate new position with wobble
  //     let newLocX = x + sin(offset + angleOffset) * 10;
  //     let newLocY = y + cos(offset + angleOffset) * 10;
      
  //     // Sample color and draw rect
  //     let c = img.get(x, y);
  //     fill(c);
  //     noStroke();
  //     rect(newLocX, newLocY, size, size);
  //   }
  // }
  // offset += 0.05; // Increase for faster wobble



  for (let i = 0; i < numBubbles; i++) { 
    
    if (mouseX <= abs(bubble[i].x+30) && mouseX >= bubble[i].x-30 && mouseY <= abs(bubble[i].y+30) && mouseY >= bubble[i].y - 30) {
      
      
        print(r);
        
      if (r < 45) {
        r += 20;
      }
        bubble[i].hoverRect();
      
  } else {
    r = 20;
  }
    noiseSeed(i);
    bubble[i].show();
  } 
  
  let tint = tintSlider.value();
  
  // filter
      push();
  //add a slider for this too
        fill(tint,60,40,99);
        blendMode(SCREEN);
        rect(0,0,600,650);
      pop();
}

// function drawBlob () {
//   let wobble = wobbleSlider.value()
//   let smth = smthSlider.value();
//   t += 0.01
//   beginShape()
//     for(let i = 0; i < verts; i++){
//       let f = noise(50*cos(i/verts*2*PI)/smth + t, 50*sin(i/verts*2*PI)/smth + t)
//       vertex(x + (r+wobble*f) * cos( (i/verts) * 2 * PI ), y + (r+wobble*f) * sin( (i/verts) * 2 * PI ) )
//     }
//   endShape(CLOSE)
// }