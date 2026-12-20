# Ex07 Smiley Drawing using HTML5 Canvas
## Date:20.12.2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
'''

    <html>
    <head>
        <title>Smiley Face</title>
    </head>

    <body bgcolor="lightblue">

        <canvas id="myCanvas" width="800" height="750"></canvas>

        <script>

            var c = document.getElementById("myCanvas");
            var ctx = c.getContext("2d");

            // Face
            ctx.beginPath();
            ctx.arc(400, 300, 250, 0, 2*Math.PI);
            ctx.fillStyle = "yellow";
            ctx.fill();
            ctx.lineWidth = 5;
            ctx.strokeStyle = "orange";
            ctx.stroke();

            // Left Eye
            ctx.beginPath();
            ctx.arc(300, 240, 45, 0, 2*Math.PI);
            ctx.fillStyle = "white";
            ctx.fill();
            ctx.strokeStyle = "blue";
            ctx.stroke();

            // Right Eye
            ctx.beginPath();
            ctx.arc(500, 240, 45, 0, 2*Math.PI);
            ctx.fillStyle = "white";
            ctx.fill();
            ctx.strokeStyle = "blue";
            ctx.stroke();

            // Left Pupil
            ctx.beginPath();
            ctx.arc(300, 240, 22, 0, 2*Math.PI);
            ctx.fillStyle = "navy";
            ctx.fill();

            // Right Pupil
            ctx.beginPath();
            ctx.arc(500, 240, 22, 0, 2*Math.PI);
            ctx.fillStyle = "navy";
            ctx.fill();

            // Nose
            ctx.beginPath();
            ctx.arc(400, 320, 25, 0, 2*Math.PI);
            ctx.fillStyle = "orange";
            ctx.fill();

            // Left Cheek
            ctx.beginPath();
            ctx.arc(240, 360, 25, 0, 2*Math.PI);
            ctx.fillStyle = "pink";
            ctx.fill();

            // Right Cheek
            ctx.beginPath();
            ctx.arc(560, 360, 25, 0, 2*Math.PI);
            ctx.fillStyle = "pink";
            ctx.fill();

            // Smile
            ctx.beginPath();
            ctx.moveTo(260, 380);
            ctx.arc(400, 380, 140, 0, Math.PI);
            ctx.lineTo(260, 380);
            ctx.fillStyle = "red";
            ctx.fill();
            ctx.lineWidth = 4;
            ctx.strokeStyle = "darkred";
            ctx.stroke();

            // Name
            ctx.font = "bold 38px Arial";
            ctx.fillStyle = "darkblue";
            ctx.fillText("M. YOGESH BALA GURU", 200, 650);

        </script>

    </body>
    </html>

'''



## OUTPUT!
![alt text](<yog/Screenshot 2026-12-20 202041.png>)


## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
