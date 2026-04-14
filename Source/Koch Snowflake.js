let points = [];

function divideLine(p1, p2, depth) {
    if (depth === 0) {
        points.push(p1[0], p1[1]);
        points.push(p2[0], p2[1]);
        return;
    }
    let dx = p2[0] - p1[0];
    let dy = p2[1] - p1[1];
    let pA = [p1[0] + dx / 3, p1[1] + dy / 3];
    let pC = [p1[0] + dx * 2 / 3, p1[1] + dy * 2 / 3];
    let angle = Math.PI / 3;
    let cos60 = Math.cos(angle);
    let sin60 = Math.sin(angle);
    let vx = pC[0] - pA[0];
    let vy = pC[1] - pA[1];
    let pB = [
        pA[0] + vx * cos60 - vy * sin60,
        pA[1] + vx * sin60 + vy * cos60
    ];
    divideLine(p1, pA, depth - 1);
    divideLine(pA, pB, depth - 1);
    divideLine(pB, pC, depth - 1);
    divideLine(pC, p2, depth - 1);
}

function drawKoch() {
    const type = document.getElementById("variantSelect").value;
    let depth = parseInt(document.getElementById("depthInput").value);
    if (depth > 7) depth = 7;
    points = [];

    if (type === "type1") {
        divideLine([-0.8, 0.0], [0.8, 0.0], depth);
    } else {
        divideLine([-0.6, -0.4], [0.0, 0.6], depth);
        divideLine([0.0, 0.6], [0.6, -0.4], depth);
        divideLine([0.6, -0.4], [-0.6, -0.4], depth);
    }

    gl.clearColor(1.0, 1.0, 1.0, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
    
    const posLoc = gl.getAttribLocation(shaderProgram, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const offLoc = gl.getUniformLocation(shaderProgram, "u_offset");
    gl.uniform2f(offLoc, parseFloat(document.getElementById("offsetX").value), parseFloat(document.getElementById("offsetY").value));
    
    const zoomLoc = gl.getUniformLocation(shaderProgram, "u_zoom");
    gl.uniform1f(zoomLoc, parseFloat(document.getElementById("zoomInput").value));

    const aspectLoc = gl.getUniformLocation(shaderProgram, "u_aspect");
    gl.uniform1f(aspectLoc, gl.canvas.width / gl.canvas.height);

    const colorHex = document.getElementById("colorPicker").value;
    const r = parseInt(colorHex.slice(1, 3), 16) / 255;
    const g = parseInt(colorHex.slice(3, 5), 16) / 255;
    const b = parseInt(colorHex.slice(5, 7), 16) / 255;
    const colorLoc = gl.getUniformLocation(shaderProgram, "u_color");
    gl.uniform4f(colorLoc, r, g, b, 1.0);

    gl.drawArrays(gl.LINES, 0, points.length / 2);
}