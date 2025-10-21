// src/shaders/simple_gradient.frag
uniform float u_time;
varying vec2 vUv;

void main() {
    // R: Varies along the X-axis (u)
    // G: Varies along the Y-axis (v)
    // B: Adds a subtle pulsing effect based on time
    vec3 color = vec3(vUv.x, vUv.y, sin(u_time) * 0.5 + 0.5);

    gl_FragColor = vec4(color, 1.0);
}