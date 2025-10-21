#version 300 es
// 'in' attributes receive data from the JavaScript buffers
in vec4 a_position; 

void main() {
   // gl_Position is the mandatory output variable for the vertex's final position
   gl_Position = a_position;
}