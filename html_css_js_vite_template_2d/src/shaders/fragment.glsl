#version 300 es
precision highp float;

// 'out' variables define the final color written to the screen
out vec4 outColor;

void main() {
   // Set the output color to solid blue (R=0.0, G=0.0, B=1.0, Alpha=1.0)
   outColor = vec4(0.0, 0.0, 1.0, 1.0);
}