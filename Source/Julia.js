let juliaProgram = null;

function initJuliaShader() {
    if (juliaProgram) return;
    const vsSource = `attribute vec2 a_position; void main() { gl_Position = vec4(a_position, 0.0, 1.0); }`;
    const fsSource = `
        precision highp float;
        uniform vec2 u_resolution;
        uniform vec2 u_offset;
        uniform float u_zoom;
        uniform vec2 u_c;
        uniform int u_maxIter;
        uniform vec4 u_color;
        
        void main() {
            vec2 uv = (gl_FragCoord.xy - u_resolution / 2.0) / min(u_resolution.x, u_resolution.y);
            vec2 z = uv * u_zoom + u_offset;
            vec2 c = u_c;
            int iter = 0;
            
            for(int i = 0; i < 500; i++) {
                if(i >= u_maxIter) break;
                float x = (z.x * z.x - z.y * z.y) + c.x;
                float y = (z.y * z.x + z.x * z.y) + c.y;
                z = vec2(x, y);
                if((z.x * z.x + z.y * z.y) > 4.0) break;
                iter++;
            }
            
            if (iter == u_maxIter) {
                gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
            } else {
                float t = float(iter) / float(u_maxIter);
                gl_FragColor = vec4(t * u_color.r, t * u_color.g, t * u_color.b, 1.0);
            }
        }
    `;
    juliaProgram = gl.createProgram();
    gl.attachShader(juliaProgram, compileShader(gl.VERTEX_SHADER, vsSource));
    gl.attachShader(juliaProgram, compileShader(gl.FRAGMENT_SHADER, fsSource));
    gl.linkProgram(juliaProgram);
}

function drawJulia() {
    initJuliaShader();
    gl.useProgram(juliaProgram);
    const quadVertices = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, quadVertices, gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(juliaProgram, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
    
    gl.uniform2f(gl.getUniformLocation(juliaProgram, "u_resolution"), gl.canvas.width, gl.canvas.height);
    gl.uniform2f(gl.getUniformLocation(juliaProgram, "u_offset"), parseFloat(document.getElementById("offsetX").value), parseFloat(document.getElementById("offsetY").value));
    gl.uniform1f(gl.getUniformLocation(juliaProgram, "u_zoom"), parseFloat(document.getElementById("zoomInput").value));
    gl.uniform2f(gl.getUniformLocation(juliaProgram, "u_c"), parseFloat(document.getElementById("cReal").value), parseFloat(document.getElementById("cImag").value));
    gl.uniform1i(gl.getUniformLocation(juliaProgram, "u_maxIter"), parseInt(document.getElementById("iterInput").value));
    
    const colorHex = document.getElementById("colorPicker").value;
    const r = parseInt(colorHex.slice(1, 3), 16) / 255;
    const g = parseInt(colorHex.slice(3, 5), 16) / 255;
    const b = parseInt(colorHex.slice(5, 7), 16) / 255;
    gl.uniform4f(gl.getUniformLocation(juliaProgram, "u_color"), r, g, b, 1.0);
    
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
}