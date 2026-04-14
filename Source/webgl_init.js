let gl;
let shaderProgram;

function initWebGL(canvasId) {
    const canvas = document.getElementById(canvasId);
    gl = canvas.getContext("webgl");

    if (!gl) return null;

    const vsSource = `
        attribute vec2 a_position;
        uniform vec2 u_offset;
        uniform float u_zoom;
        uniform float u_aspect;
        void main() {
            vec2 pos = (a_position - u_offset) / u_zoom;
            pos.x = pos.x / u_aspect;
            gl_Position = vec4(pos, 0.0, 1.0);
        }
    `;

    const fsSource = `
        precision mediump float;
        uniform vec4 u_color;
        void main() {
            gl_FragColor = u_color; 
        }
    `;

    function hexToRgb(hex) {
        const r = parseInt(hex.slice(1, 3), 16) / 255;
        const g = parseInt(hex.slice(3, 5), 16) / 255;
        const b = parseInt(hex.slice(5, 7), 16) / 255;
        return [r, g, b, 1.0];
    }

    const vertexShader = compileShader(gl.VERTEX_SHADER, vsSource);
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fsSource);


    shaderProgram = gl.createProgram();
    gl.attachShader(shaderProgram, compileShader(gl.VERTEX_SHADER, vsSource));
    gl.attachShader(shaderProgram, compileShader(gl.FRAGMENT_SHADER, fsSource));
    gl.linkProgram(shaderProgram);
    gl.useProgram(shaderProgram);
    
    return gl;
}

function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
}