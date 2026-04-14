let minkowskiPoints = [];

function divideMinkowski(p1, p2, depth) {
    if (depth === 0) {
        minkowskiPoints.push(p1[0], p1[1]);
        minkowskiPoints.push(p2[0], p2[1]);
        return;
    }
    let dx = (p2[0] - p1[0]) / 4;
    let dy = (p2[1] - p1[1]) / 4;
    let nx = -dy;
    let ny = dx;
    let pA = [p1[0] + dx, p1[1] + dy];
    let pB = [pA[0] + nx, pA[1] + ny];
    let pC = [pB[0] + dx, pB[1] + dy];
    let pD = [pC[0] - nx, pC[1] - ny];
    let pE = [pD[0] - nx, pD[1] - ny];
    let pF = [pE[0] + dx, pE[1] + dy];
    let pG = [pF[0] + nx, pF[1] + ny];

    divideMinkowski(p1, pA, depth - 1);
    divideMinkowski(pA, pB, depth - 1);
    divideMinkowski(pB, pC, depth - 1);
    divideMinkowski(pC, pD, depth - 1);
    divideMinkowski(pD, pE, depth - 1);
    divideMinkowski(pE, pF, depth - 1);
    divideMinkowski(pF, pG, depth - 1);
    divideMinkowski(pG, p2, depth - 1);
}

function drawMinkowski() {
    const type = document.getElementById("variantSelect").value;
    let depth = parseInt(document.getElementById("depthInput").value);
    if (depth > 6) depth = 6;
    minkowskiPoints = [];

    if (type === "type1") {
        divideMinkowski([-0.8, 0.0], [0.8, 0.0], depth);
    } else {
        divideMinkowski([-0.5, 0.5], [0.5, 0.5], depth);
        divideMinkowski([0.5, 0.5], [0.5, -0.5], depth);
        divideMinkowski([0.5, -0.5], [-0.5, -0.5], depth);
        divideMinkowski([-0.5, -0.5], [-0.5, 0.5], depth);
    }

    gl.clearColor(1.0, 1.0, 1.0, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(minkowskiPoints), gl.STATIC_DRAW);
    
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

    gl.drawArrays(gl.LINES, 0, minkowskiPoints.length / 2);
}